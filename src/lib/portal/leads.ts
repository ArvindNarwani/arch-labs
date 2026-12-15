export const LEAD_STATUSES = [
  "new",
  "contacted",
  "replied",
  "qualified",
  "won",
  "lost",
  "no_response",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const SEGMENTS = ["local-smb", "ecommerce-saas", "ai-ml"] as const;
export const CHANNELS = ["cold-email", "linkedin", "whatsapp", "referral", "other"] as const;

export function isLeadStatus(value: string | undefined): value is LeadStatus {
  return !!value && (LEAD_STATUSES as readonly string[]).includes(value);
}
