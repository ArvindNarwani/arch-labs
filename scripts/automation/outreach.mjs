// Automated lead outreach.
//
//   Dry run (no network, no credentials):
//     node scripts/automation/outreach.mjs --dry-run
//
//   Live (needs the outreach migration applied + env vars):
//     SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY,
//     GEMINI_API_KEY or OPENAI_API_KEY (optional, improves drafts),
//     RESEND_API_KEY + INQUIRY_FROM_EMAIL (optional, sends approved mail),
//     OUTREACH_AUTO_SEND=true (default false)
//
// Every live touch is stored and, unless auto-send is explicitly enabled,
// queued for human approval. Nothing is sent from this script without a key.

import fs from "node:fs";
import { fileURLToPath } from "node:url";
import {
  dedupeKey,
  draftOutreach,
  dueStep,
  isQualified,
  scoreLead,
} from "../../src/lib/automation/outreach.ts";
import { getAiProvider } from "../../src/lib/ai/provider.ts";

const DRY = process.argv.includes("--dry-run");
const AUTO_SEND = process.env.OUTREACH_AUTO_SEND === "true";
const MIN_SCORE = Number(process.env.OUTREACH_MIN_SCORE ?? 40);

async function auditWebsite(website) {
  if (!website) return {};
  const target = website.startsWith("http") ? website : `https://${website}`;
  const started = Date.now();

  try {
    const response = await fetch(target, {
      redirect: "follow",
      signal: AbortSignal.timeout(30_000),
      headers: { "user-agent": "Mozilla/5.0 (compatible; ArchLabsAudit/1.0)" },
    });
    const html = await response.text();
    const responseMs = Date.now() - started;
    const htmlKB = Math.round(Buffer.byteLength(html) / 1024);
    const finalUrl = response.url || target;

    const has = (pattern) => pattern.test(html);
    const viewport = has(/<meta[^>]+name=["']viewport["']/i);
    const title = has(/<title[^>]*>[^<]{3,}/i);
    const description = has(/<meta[^>]+name=["']description["']/i);
    const h1 = has(/<h1[\s>]/i);

    return {
      reachable: true,
      https: finalUrl.startsWith("https"),
      mobileFriendly: viewport,
      responseMs,
      htmlKB,
      images: (html.match(/<img[\s>]/gi) || []).length,
      // Heuristics, clearly labelled: speed proxy from time + weight,
      // SEO from the four basics a page must have.
      performanceScore: Math.max(
        0,
        Math.min(100, 100 - Math.floor(responseMs / 50) - Math.floor(htmlKB / 20)),
      ),
      seoScore: (viewport ? 25 : 0) + (title ? 25 : 0) + (description ? 25 : 0) + (h1 ? 25 : 0),
    };
  } catch {
    return { reachable: false };
  }
}

async function polishDraft(draft, lead) {
  const ai = getAiProvider();
  if (!ai) return draft;
  try {
    const text = await ai.complete([
      {
        role: "system",
        content:
          "You write short, specific cold emails for a software studio. No hype, no flattery, at most 120 words. Keep the signature line.",
      },
      {
        role: "user",
        content: `Company: ${lead.company}\nContact: ${lead.contactName ?? "unknown"}\n\nImprove this draft without changing its facts:\n\nSubject: ${draft.subject}\n\n${draft.body}`,
      },
    ]);
    return { subject: draft.subject, body: text.trim() };
  } catch {
    return draft;
  }
}

// ---------------------------------------------------------------------------
// Dry run: deterministic, offline, uses the fixture's audit signals.
// ---------------------------------------------------------------------------

if (DRY) {
  const fixturePath = fileURLToPath(new URL("./sample-leads.json", import.meta.url));
  const sample = JSON.parse(fs.readFileSync(fixturePath, "utf8"));
  const seen = new Set();

  for (const item of sample) {
    const lead = item.lead;
    const key = dedupeKey(lead);
    if (seen.has(key)) {
      console.log(`SKIP duplicate ${key}`);
      continue;
    }
    seen.add(key);

    const scored = scoreLead(lead, item.audit ?? {});
    const qualified = isQualified(scored, MIN_SCORE);
    console.log(`\n${lead.company}  score=${scored.score}  qualified=${qualified}`);
    console.log(`  ${scored.reasons.join(" · ") || "no signals"}`);
    if (!qualified) continue;

    const step = dueStep(item.sentCount ?? 0, item.lastSentAt ? new Date(item.lastSentAt) : null, new Date());
    if (!step) {
      console.log("  no touch due today");
      continue;
    }
    const draft = draftOutreach(lead, item.audit ?? {}, item.sentCount ?? 0);
    console.log(`  step ${item.sentCount ?? 0} (${step.purpose})`);
    console.log(`  Subject: ${draft.subject}`);
    console.log(
      draft.body
        .split("\n")
        .map((line) => `  | ${line}`)
        .join("\n"),
    );
  }

  console.log("\nDry run complete. No database writes, no emails sent.");
  process.exit(0);
}

// ---------------------------------------------------------------------------
// Live run.
// ---------------------------------------------------------------------------

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.log("Not configured (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY missing). Exiting.");
  process.exit(0);
}

const { createClient } = await import("@supabase/supabase-js");
const admin = createClient(url, key, { auth: { persistSession: false } });

const startedAt = Date.now();
const { data: run } = await admin
  .from("automation_runs")
  .insert({ workflow: "lead-outreach", trigger: "schedule", status: "running" })
  .select("id")
  .single();

let drafted = 0;
let sent = 0;
let skipped = 0;

try {
  const { data: leads, error } = await admin
    .from("leads")
    .select("id,company,contact_name,email,website,segment,offer,status")
    .in("status", ["new", "contacted"])
    .limit(25);
  if (error) throw new Error(error.message);

  for (const lead of leads ?? []) {
    const { data: history } = await admin
      .from("outreach_messages")
      .select("id,step,status,sent_at")
      .eq("lead_id", lead.id)
      .order("step", { ascending: false });

    const sentMessages = (history ?? []).filter((m) => m.status === "sent");
    const sentCount = sentMessages.length;
    const lastSentAt = sentMessages[0]?.sent_at ? new Date(sentMessages[0].sent_at) : null;
    const step = dueStep(sentCount, lastSentAt, new Date());

    if (!step) { skipped += 1; continue; }
    if ((history ?? []).some((m) => m.step === sentCount && ["draft", "pending_approval", "approved"].includes(m.status))) {
      skipped += 1;
      continue;
    }

    const audit = await auditWebsite(lead.website);
    const scored = scoreLead(
      { company: lead.company, contactName: lead.contact_name, email: lead.email, website: lead.website, segment: lead.segment, offer: lead.offer },
      audit,
    );

    await admin
      .from("leads")
      .update({ score: scored.score, score_reasons: scored.reasons, audit })
      .eq("id", lead.id);

    if (!isQualified(scored, MIN_SCORE) || !lead.email) { skipped += 1; continue; }

    const base = draftOutreach(
      { company: lead.company, contactName: lead.contact_name, email: lead.email, website: lead.website, segment: lead.segment, offer: lead.offer },
      audit,
      sentCount,
    );
    const draft = await polishDraft(base, lead);

    const { data: approval } = await admin
      .from("approvals")
      .insert({
        kind: "outreach_email",
        title: `Outreach: ${lead.company}`,
        summary: draft.subject,
        payload: { lead_id: lead.id, to: lead.email, subject: draft.subject, body: draft.body, step: sentCount },
      })
      .select("id")
      .single();

    await admin.from("outreach_messages").insert({
      lead_id: lead.id,
      step: sentCount,
      to_email: lead.email,
      subject: draft.subject,
      body: draft.body,
      status: "pending_approval",
      approval_id: approval?.id ?? null,
    });
    drafted += 1;
  }

  // Send only messages an admin approved (and only with auto-send enabled).
  if (AUTO_SEND && process.env.RESEND_API_KEY && process.env.INQUIRY_FROM_EMAIL) {
    const { data: approved } = await admin
      .from("outreach_messages")
      .select("id,to_email,subject,body")
      .eq("status", "approved")
      .limit(25);

    for (const message of approved ?? []) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.INQUIRY_FROM_EMAIL,
          to: [message.to_email],
          subject: message.subject,
          text: message.body,
        }),
      });
      const result = await response.json().catch(() => ({}));
      await admin
        .from("outreach_messages")
        .update(
          response.ok
            ? { status: "sent", sent_at: new Date().toISOString(), provider_id: result.id ?? null }
            : { status: "failed", error: result.message ?? `Resend ${response.status}` },
        )
        .eq("id", message.id);
      if (response.ok) sent += 1;
    }
  }

  if (run?.id) {
    await admin
      .from("automation_runs")
      .update({
        status: "success",
        output: { drafted, sent, skipped },
        finished_at: new Date().toISOString(),
        duration_ms: Date.now() - startedAt,
      })
      .eq("id", run.id);
  }
  console.log(`Run complete: ${drafted} drafted, ${sent} sent, ${skipped} skipped.`);
} catch (error) {
  if (run?.id) {
    await admin
      .from("automation_runs")
      .update({
        status: "failed",
        error: error instanceof Error ? error.message : String(error),
        finished_at: new Date().toISOString(),
        duration_ms: Date.now() - startedAt,
      })
      .eq("id", run.id);
  }
  console.error("Run failed:", error);
  process.exit(1);
}
