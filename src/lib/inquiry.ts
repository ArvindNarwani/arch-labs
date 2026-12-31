export const SERVICE_OPTIONS = [
  "Web Development",
  "SEO & Performance",
  "Data Annotation",
  "Full Project (Build + Grow)",
  "Other",
] as const;

export const BUDGET_OPTIONS = [
  "Under $2,000",
  "$2,000 – $5,000",
  "$5,000 – $10,000",
  "$10,000 – $25,000",
  "$25,000+",
  "Not sure yet",
] as const;

export const TIMELINE_OPTIONS = [
  "ASAP",
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "Flexible",
] as const;

export const PROJECT_TYPE_OPTIONS = [
  "New website",
  "Web app or portal",
  "Redesign",
  "SEO / performance",
  "Data annotation",
  "Other",
] as const;

export type UtmFields = Partial<
  Record<"source" | "medium" | "campaign" | "term" | "content", string>
>;

export type InquiryInput = {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  services: string[];
  projectType?: string;
  budget?: string;
  timeline?: string;
  message: string;
  consent: boolean;
  source?: string;
  referrer?: string;
  utm?: UtmFields;
  packageSlug?: string;
};

export type InquiryField = keyof InquiryInput;
export type InquiryErrors = Partial<Record<InquiryField | "captcha", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(value: unknown, max = 500): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function strArray(value: unknown, max = 12): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((v): v is string => typeof v === "string")
    .map((v) => v.trim().slice(0, 80))
    .filter(Boolean)
    .slice(0, max);
}

function utmOf(value: unknown): UtmFields {
  const raw = (value ?? {}) as Record<string, unknown>;
  const out: UtmFields = {};
  (["source", "medium", "campaign", "term", "content"] as const).forEach((key) => {
    const v = str(raw[key], 200);
    if (v) out[key] = v;
  });
  return out;
}

export function validateInquiry(input: unknown): {
  ok: boolean;
  errors: InquiryErrors;
  value: InquiryInput;
} {
  const raw = (input ?? {}) as Record<string, unknown>;
  const value: InquiryInput = {
    name: str(raw.name, 120),
    email: str(raw.email, 200).toLowerCase(),
    company: str(raw.company, 160),
    phone: str(raw.phone, 40),
    services: strArray(raw.services),
    projectType: str(raw.projectType, 80),
    budget: str(raw.budget, 80),
    timeline: str(raw.timeline, 80),
    message: str(raw.message, 5000),
    consent: raw.consent === true,
    source: str(raw.source, 200),
    referrer: str(raw.referrer, 500),
    utm: utmOf(raw.utm),
    packageSlug: str(raw.packageSlug, 120),
  };

  const errors: InquiryErrors = {};
  if (value.name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(value.email)) errors.email = "Please enter a valid email address.";
  if (value.services.length === 0) errors.services = "Choose at least one service.";
  if (value.message.length < 10)
    errors.message = "Tell us a little more (at least 10 characters).";
  if (!value.consent) errors.consent = "Please accept the privacy terms.";
  if (value.phone && value.phone.replace(/\D/g, "").length < 5)
    errors.phone = "Please enter a valid phone number or leave it empty.";

  return { ok: Object.keys(errors).length === 0, errors, value };
}
