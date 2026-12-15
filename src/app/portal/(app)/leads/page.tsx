import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/portal/session";
import { LEAD_STATUSES, isLeadStatus } from "@/lib/portal/leads";
import { createLead, deleteLead, updateLead } from "./actions";

const STATUS_LABEL: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  replied: "Replied",
  qualified: "Qualified",
  won: "Won",
  lost: "Lost",
  no_response: "No response",
};

const STATUS_STYLE: Record<string, string> = {
  new: "border-white/15 bg-white/[0.03] text-white/55",
  contacted: "border-sky-300/30 bg-sky-300/[0.08] text-sky-200",
  replied: "border-violet-300/30 bg-violet-300/[0.08] text-violet-200",
  qualified: "border-amber-300/30 bg-amber-300/[0.08] text-amber-200",
  won: "border-[var(--accent)]/30 bg-[var(--accent)]/[0.08] text-[var(--accent)]",
  lost: "border-red-400/25 bg-red-400/[0.06] text-red-200",
  no_response: "border-white/10 bg-white/[0.02] text-white/35",
};

const SEGMENT_LABEL: Record<string, string> = {
  "local-smb": "Local SMB",
  "ecommerce-saas": "E-commerce / SaaS",
  "ai-ml": "AI / ML",
};

const CHANNEL_LABEL: Record<string, string> = {
  "cold-email": "Cold email",
  linkedin: "LinkedIn",
  whatsapp: "WhatsApp",
  referral: "Referral",
  other: "Other",
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3 text-[14px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-[var(--accent)]/50";

type Lead = {
  id: string;
  company: string;
  contact_name: string | null;
  email: string | null;
  phone: string | null;
  segment: string | null;
  channel: string | null;
  offer: string | null;
  status: string;
  next_step: string | null;
  next_step_at: string | null;
  notes: string | null;
  created_at: string;
};

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: { status?: string; created?: string; saved?: string; deleted?: string; error?: string };
}) {
  const { supabase, profile } = await getSession();
  if (!profile || profile.role === "team_member") redirect("/portal");

  const active = isLeadStatus(searchParams.status) ? searchParams.status : null;

  let query = supabase
    .from("leads")
    .select("id,company,contact_name,email,phone,segment,channel,offer,status,next_step,next_step_at,notes,created_at")
    .order("created_at", { ascending: false })
    .limit(200);
  if (active) query = query.eq("status", active);

  const { data } = await query;
  const leads = (data ?? []) as Lead[];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-display text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
            Leads
          </p>
          <h1 className="headline mt-3 text-[clamp(1.8rem,4vw,2.8rem)] text-white">
            Outbound pipeline.
          </h1>
          <p className="mt-3 text-[14px] text-[#a8a8ad]">
            Prospects, channels, offers, and the next step for each one.
          </p>
        </div>
        <Link
          href="/portal/leads/export"
          className="rounded-full border border-white/15 px-5 py-2.5 font-display text-[11px] uppercase tracking-[0.12em] text-white/60 transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
        >
          Export CSV
        </Link>
      </div>

      {searchParams.created ? <Banner>Lead added.</Banner> : null}
      {searchParams.saved ? <Banner>Lead updated.</Banner> : null}
      {searchParams.deleted ? <Banner>Lead deleted.</Banner> : null}
      {searchParams.error ? <Banner error>{searchParams.error}</Banner> : null}

      <div className="mt-6 flex flex-wrap gap-2">
        <Filter href="/portal/leads" active={!active} label="All" />
        {LEAD_STATUSES.map((status) => (
          <Filter
            key={status}
            href={`/portal/leads?status=${status}`}
            active={active === status}
            label={STATUS_LABEL[status]}
          />
        ))}
      </div>

      <details className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <summary className="cursor-pointer list-none font-display text-[12px] uppercase tracking-[0.18em] text-[var(--accent)]">
          + Add a lead
        </summary>
        <form action={createLead} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Company *"><input name="company" required className={inputClass} placeholder="Acme Store" /></Field>
          <Field label="Contact"><input name="contact_name" className={inputClass} placeholder="Jane Doe" /></Field>
          <Field label="Role"><input name="role" className={inputClass} placeholder="Owner" /></Field>
          <Field label="Email"><input type="email" name="email" className={inputClass} placeholder="jane@acme.com" /></Field>
          <Field label="Phone"><input name="phone" className={inputClass} placeholder="+92 300 0000000" /></Field>
          <Field label="Website"><input name="website" className={inputClass} placeholder="https://acme.com" /></Field>
          <Field label="LinkedIn"><input name="linkedin" className={inputClass} placeholder="https://linkedin.com/in/…" /></Field>
          <Field label="Segment">
            <select name="segment" className={inputClass}>
              <option value="">Select…</option>
              <option value="local-smb">Local SMB</option>
              <option value="ecommerce-saas">E-commerce / SaaS</option>
              <option value="ai-ml">AI / ML</option>
            </select>
          </Field>
          <Field label="Channel">
            <select name="channel" className={inputClass}>
              <option value="">Select…</option>
              <option value="cold-email">Cold email</option>
              <option value="linkedin">LinkedIn</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="referral">Referral</option>
              <option value="other">Other</option>
            </select>
          </Field>
          <Field label="Offer"><input name="offer" className={inputClass} placeholder="Website Launch / Free site check" /></Field>
          <Field label="Next step"><input name="next_step" className={inputClass} placeholder="Follow up with audit" /></Field>
          <Field label="Next step date"><input type="date" name="next_step_at" className={inputClass} /></Field>
          <Field label="Notes" wide><textarea name="notes" rows={2} className={`${inputClass} resize-y`} placeholder="Signal you noticed, who you spoke to…" /></Field>
          <div className="sm:col-span-2 lg:col-span-3">
            <button type="submit" className="btn-primary !px-6 !py-3 !text-[13px]">Add lead</button>
          </div>
        </form>
      </details>

      {leads.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-[14px] text-white/40">
          No leads yet. Add the first one above.
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {leads.map((lead) => (
            <details key={lead.id} className="group rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 sm:px-6">
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[15px] font-medium text-white">
                    {lead.company}
                    {lead.contact_name ? <span className="ml-2 text-[12px] text-white/35">{lead.contact_name}</span> : null}
                  </p>
                  <p className="mt-0.5 text-[12px] text-white/40">
                    {[lead.email, lead.phone].filter(Boolean).join(" · ") || "No contact details"}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {lead.segment ? <Chip>{SEGMENT_LABEL[lead.segment] ?? lead.segment}</Chip> : null}
                  {lead.channel ? <Chip>{CHANNEL_LABEL[lead.channel] ?? lead.channel}</Chip> : null}
                  {lead.next_step_at ? <Chip>Next: {lead.next_step_at}</Chip> : null}
                  <span className={`rounded-full border px-3 py-1 font-display text-[10px] uppercase tracking-[0.12em] ${STATUS_STYLE[lead.status] ?? STATUS_STYLE.new}`}>
                    {STATUS_LABEL[lead.status] ?? lead.status}
                  </span>
                  <span className="text-[var(--accent)] transition-transform group-open:rotate-45">+</span>
                </div>
              </summary>

              <div className="mt-5 border-t border-white/5 pt-5">
                {lead.offer ? (
                  <p className="text-[12px] text-white/45">Offer: <span className="text-white/75">{lead.offer}</span></p>
                ) : null}
                <form action={updateLead} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <input type="hidden" name="id" value={lead.id} />
                  <Field label="Status">
                    <select name="status" defaultValue={lead.status} className={inputClass}>
                      {LEAD_STATUSES.map((status) => (
                        <option key={status} value={status}>{STATUS_LABEL[status]}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Next step"><input name="next_step" defaultValue={lead.next_step ?? ""} className={inputClass} /></Field>
                  <Field label="Next step date"><input type="date" name="next_step_at" defaultValue={lead.next_step_at ?? ""} className={inputClass} /></Field>
                  <Field label="Notes"><textarea name="notes" rows={1} defaultValue={lead.notes ?? ""} className={`${inputClass} resize-y`} /></Field>
                  <div className="flex flex-wrap items-center gap-3 sm:col-span-2 lg:col-span-4">
                    <button type="submit" className="rounded-full border border-white/15 px-4 py-2 font-display text-[11px] uppercase tracking-[0.12em] text-white/65 transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]">
                      Save
                    </button>
                  </div>
                </form>
                {profile.role === "admin" ? (
                  <form action={deleteLead} className="mt-2">
                    <input type="hidden" name="id" value={lead.id} />
                    <button type="submit" className="font-display text-[10px] uppercase tracking-[0.12em] text-white/25 transition-colors hover:text-red-300">
                      Delete lead
                    </button>
                  </form>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}

function Banner({ children, error = false }: { children: React.ReactNode; error?: boolean }) {
  return (
    <p
      role={error ? "alert" : undefined}
      className={
        error
          ? "mt-6 rounded-xl border border-red-400/25 bg-red-400/[0.06] px-4 py-3 text-[13px] text-red-100"
          : "mt-6 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/[0.06] px-4 py-3 text-[13px] text-white/80"
      }
    >
      {children}
    </p>
  );
}

function Filter({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      className={
        active
          ? "rounded-full border border-[var(--accent)] bg-[var(--accent)] px-4 py-2 font-display text-[11px] font-semibold text-[#0a0a0a]"
          : "rounded-full border border-white/15 px-4 py-2 font-display text-[11px] text-white/55 transition-colors hover:border-white/35 hover:text-white"
      }
    >
      {label}
    </Link>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 px-2.5 py-1 font-display text-[10px] uppercase tracking-[0.1em] text-white/40">
      {children}
    </span>
  );
}

function Field({ label, children, wide = false }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <label className={wide ? "block sm:col-span-2 lg:col-span-3" : "block"}>
      <span className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.14em] text-white/40">{label}</span>
      {children}
    </label>
  );
}
