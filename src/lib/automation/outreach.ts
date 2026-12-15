// Outreach automation core: scoring, sequencing, and draft generation.
// Pure functions with no network or database access, so they run under
// `node --test` and inside the scheduled runner alike.

export type LeadInput = {
  company: string;
  contactName?: string | null;
  email?: string | null;
  website?: string | null;
  segment?: string | null;
  offer?: string | null;
};

export type AuditSignals = {
  reachable?: boolean;
  https?: boolean;
  mobileFriendly?: boolean | null;
  performanceScore?: number | null;
  seoScore?: number | null;
  accessibilityScore?: number | null;
  brokenLinks?: number | null;
};

export type ScoredLead = { score: number; reasons: string[] };

/** 0–100. Higher means a better fit for a website/SEO offer. */
export function scoreLead(lead: LeadInput, audit: AuditSignals = {}): ScoredLead {
  let score = 0;
  const reasons: string[] = [];
  const add = (points: number, reason: string) => {
    score += points;
    reasons.push(`+${points} ${reason}`);
  };

  if (lead.email) add(20, "has a contact email");
  if (lead.website) add(10, "has a website to audit");
  if (audit.reachable === false) add(15, "website unreachable");
  if (audit.https === false) add(15, "no HTTPS");
  if (audit.mobileFriendly === false) add(15, "not mobile friendly");

  if (typeof audit.performanceScore === "number") {
    if (audit.performanceScore < 50) add(20, `performance ${audit.performanceScore}/100`);
    else if (audit.performanceScore < 80) add(10, `performance ${audit.performanceScore}/100`);
  }
  if (typeof audit.seoScore === "number" && audit.seoScore < 80) {
    add(10, `SEO ${audit.seoScore}/100`);
  }
  if (typeof audit.brokenLinks === "number" && audit.brokenLinks > 0) {
    add(5, `${audit.brokenLinks} broken link(s)`);
  }
  if (lead.segment === "ai-ml") add(5, "AI/ML segment");

  return { score: Math.min(100, score), reasons };
}

export const QUALIFY_THRESHOLD = 40;

export function isQualified(scored: ScoredLead, threshold = QUALIFY_THRESHOLD): boolean {
  return scored.score >= threshold;
}

export type SequenceStep = { day: number; purpose: string };

/** First touch, then two follow-ups. */
export const EMAIL_SEQUENCE: readonly SequenceStep[] = [
  { day: 0, purpose: "specific observation" },
  { day: 3, purpose: "concrete example" },
  { day: 7, purpose: "breakup" },
];

/**
 * Which touch is due given how many were sent and when.
 * Step 0 is due once; later steps are due after the gap from the previous one.
 */
export function dueStep(
  sentCount: number,
  lastSentAt: Date | null,
  now: Date,
): SequenceStep | null {
  if (sentCount >= EMAIL_SEQUENCE.length) return null;
  const step = EMAIL_SEQUENCE[sentCount];

  if (sentCount === 0) return lastSentAt ? null : step;
  if (!lastSentAt) return null;

  const gapDays = step.day - EMAIL_SEQUENCE[sentCount - 1].day;
  const elapsedDays = (now.getTime() - lastSentAt.getTime()) / 86_400_000;
  return elapsedDays >= gapDays ? step : null;
}

/** Stable key so the same company/contact is never queued twice. */
export function dedupeKey(lead: LeadInput): string {
  const company = lead.company.trim().toLowerCase().replace(/\s+/g, "-");
  const email = (lead.email ?? "").trim().toLowerCase();
  return email ? `${company}|${email}` : company;
}

export function describeIssue(audit: AuditSignals): string {
  if (audit.reachable === false) return "didn't load when I checked it";
  if (audit.https === false) return "isn't served over HTTPS";
  if (typeof audit.performanceScore === "number" && audit.performanceScore < 50) {
    return `scores ${audit.performanceScore}/100 on mobile speed`;
  }
  if (audit.mobileFriendly === false) return "is hard to use on a phone";
  if (typeof audit.seoScore === "number" && audit.seoScore < 80) {
    return `scores ${audit.seoScore}/100 on basic SEO`;
  }
  if (typeof audit.brokenLinks === "number" && audit.brokenLinks > 0) {
    return `has ${audit.brokenLinks} broken link(s)`;
  }
  return "has a few things worth tightening";
}

function firstNameOf(contactName?: string | null): string {
  const name = (contactName ?? "").trim();
  if (!name) return "there";
  if (/team|support|sales|info|admin|care|service/i.test(name)) return "there";
  return name.split(/\s+/)[0];
}

export type OutreachDraft = { subject: string; body: string };

const SIGNATURE = "— Arvind, Arch Labs · arch-labs.studio";

/**
 * Template draft used when no AI provider is configured. The AI layer can
 * rewrite it, but the fallback is always specific and sendable.
 */
export function draftOutreach(
  lead: LeadInput,
  audit: AuditSignals,
  stepIndex: number,
): OutreachDraft {
  const firstName = firstNameOf(lead.contactName);
  const issue = describeIssue(audit);
  const offer = lead.offer || "a fast website and SEO that actually brings inquiries";
  const company = lead.company;

  if (stepIndex === 0) {
    return {
      subject: `Quick note on ${company}'s site`,
      body: [
        `Hi ${firstName},`,
        ``,
        `I looked at ${company}'s site and it ${issue}. That usually costs real inquiries.`,
        ``,
        `I'm Arvind, founder of Arch Labs. We do ${offer}. If it's useful, I'll send a short prioritized list of what I'd fix first — free, no pitch.`,
        ``,
        `Worth a look?`,
        ``,
        SIGNATURE,
      ].join("\n"),
    };
  }

  if (stepIndex === 1) {
    return {
      subject: `Re: Quick note on ${company}'s site`,
      body: [
        `Hi ${firstName},`,
        ``,
        `One example: it ${issue}. Fixing the first item is usually a small job with a visible effect.`,
        ``,
        `Happy to send the full list if you want it.`,
        ``,
        SIGNATURE,
      ].join("\n"),
    };
  }

  return {
    subject: `Closing the loop`,
    body: [
      `Hi ${firstName},`,
      ``,
      `I'll stop here. If the site becomes a priority, just reply and I'll pick it back up.`,
      ``,
      `Good luck with ${company}.`,
      ``,
      SIGNATURE,
    ].join("\n"),
  };
}
