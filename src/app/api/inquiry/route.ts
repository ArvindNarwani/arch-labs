import { NextResponse } from "next/server";
import { brand } from "@/lib/data";
import { validateInquiry, type InquiryInput } from "@/lib/inquiry";
import { verifyTurnstileToken } from "@/lib/turnstile";

export const runtime = "nodejs";

// Simple in-memory throttle. This is per-instance; for multi-instance
// deployments pair it with a platform WAF or a shared store later.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

async function persistToSupabase(value: InquiryInput): Promise<boolean> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;

  const response = await fetch(`${url.replace(/\/$/, "")}/rest/v1/inquiries`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      name: value.name,
      email: value.email,
      company: value.company || null,
      phone: value.phone || null,
      services: value.services,
      project_type: value.projectType || null,
      budget_range: value.budget || null,
      timeline: value.timeline || null,
      message: value.message,
      source: value.source || null,
      utm_source: value.utm?.source || null,
      utm_medium: value.utm?.medium || null,
      utm_campaign: value.utm?.campaign || null,
      utm_term: value.utm?.term || null,
      utm_content: value.utm?.content || null,
      referrer: value.referrer || null,
      status: "new",
    }),
  });

  return response.ok;
}

async function sendWithResend(value: InquiryInput): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_NOTIFY_EMAIL || brand.email;
  const from = process.env.INQUIRY_FROM_EMAIL;
  if (!key || !from) return false;

  const lines = [
    `Name: ${value.name}`,
    `Email: ${value.email}`,
    value.company ? `Company: ${value.company}` : "",
    value.phone ? `Phone: ${value.phone}` : "",
    `Services: ${value.services.join(", ")}`,
    value.projectType ? `Project type: ${value.projectType}` : "",
    value.budget ? `Budget: ${value.budget}` : "",
    value.timeline ? `Timeline: ${value.timeline}` : "",
    value.packageSlug ? `Package: ${value.packageSlug}` : "",
    value.source ? `Source: ${value.source}` : "",
    value.referrer ? `Referrer: ${value.referrer}` : "",
    value.utm && Object.keys(value.utm).length
      ? `UTM: ${Object.entries(value.utm).map(([k, v]) => `${k}=${v}`).join("&")}`
      : "",
    "",
    value.message,
  ].filter(Boolean);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: value.email,
      subject: `New inquiry — ${value.services.join(", ")}`,
      text: lines.join("\n"),
    }),
  });

  return response.ok;
}

async function notifyViaFormspree(value: InquiryInput): Promise<boolean> {
  const endpoint =
    process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || brand.formspreeEndpoint;
  if (!endpoint) return false;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name: value.name,
      email: value.email,
      company: value.company,
      phone: value.phone,
      service: value.services.join(", "),
      project_type: value.projectType,
      budget: value.budget,
      timeline: value.timeline,
      message: value.message,
      source: value.source || "arch-labs.studio",
      referrer: value.referrer,
      _subject: `New inquiry — ${value.services.join(", ")}`,
    }),
  });

  return response.ok;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success, never process.
  if (typeof (body as Record<string, unknown>).website === "string" &&
      ((body as Record<string, unknown>).website as string).length > 0) {
    return NextResponse.json({ ok: true });
  }

  // Fail closed when TURNSTILE_SECRET_KEY is configured; skip until provisioned.
  const captchaOk = await verifyTurnstileToken(
    (body as Record<string, unknown>)["cf-turnstile-response"],
    ip,
  );
  if (!captchaOk) {
    return NextResponse.json(
      {
        error: "Please complete the verification challenge.",
        errors: { captcha: "Verification expired or failed. Please try again." },
      },
      { status: 400 },
    );
  }

  const { ok, errors, value } = validateInquiry(body);
  if (!ok) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", errors },
      { status: 422 },
    );
  }

  const results = await Promise.allSettled([
    persistToSupabase(value),
    sendWithResend(value),
    notifyViaFormspree(value),
  ]);
  const delivered = results.some(
    (result) => result.status === "fulfilled" && result.value === true,
  );

  if (!delivered) {
    return NextResponse.json(
      { error: "We could not deliver your inquiry. Please email or WhatsApp us." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
