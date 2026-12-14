import { redirect } from "next/navigation";
import { getSession } from "@/lib/portal/session";
import { updateInquiry } from "./actions";

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

const STATUS_STYLE: Record<string, string> = {
  new: "border-[var(--accent)]/30 bg-[var(--accent)]/[0.08] text-[var(--accent)]",
  qualified: "border-sky-300/30 bg-sky-300/[0.08] text-sky-200",
  won: "border-emerald-300/30 bg-emerald-300/[0.08] text-emerald-200",
  lost: "border-white/15 bg-white/[0.03] text-white/55",
  spam: "border-red-400/25 bg-red-400/[0.06] text-red-200",
};

type Inquiry = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  services: string[];
  budget_range: string | null;
  timeline: string | null;
  message: string;
  status: string;
  notes: string | null;
  created_at: string;
};

const STATUSES = ["new", "qualified", "won", "lost", "spam"];

export default async function InquiriesPage({
  searchParams,
}: {
  searchParams: { saved?: string; error?: string };
}) {
  const { supabase, profile } = await getSession();
  if (!profile || profile.role === "team_member") redirect("/portal");

  const { data } = await supabase
    .from("inquiries")
    .select("id,name,email,company,phone,services,budget_range,timeline,message,status,notes,created_at")
    .order("created_at", { ascending: false })
    .limit(100);

  const inquiries = (data ?? []) as Inquiry[];

  return (
    <div>
      <p className="font-display text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
        Inquiries
      </p>
      <h1 className="headline mt-3 text-[clamp(1.8rem,4vw,2.8rem)] text-white">
        Inbox.
      </h1>
      <p className="mt-3 text-[14px] text-[#a8a8ad]">
        Every contact and quote submission, newest first.
      </p>

      {searchParams.saved ? (
        <p className="mt-6 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/[0.06] px-4 py-3 text-[13px] text-white/80">
          Inquiry updated.
        </p>
      ) : null}
      {searchParams.error ? (
        <p role="alert" className="mt-6 rounded-xl border border-red-400/25 bg-red-400/[0.06] px-4 py-3 text-[13px] text-red-100">
          {searchParams.error}
        </p>
      ) : null}

      {inquiries.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-[14px] text-white/55">
          No inquiries yet.
        </div>
      ) : (
        <div className="mt-8 space-y-3">
          {inquiries.map((item) => (
            <details
              key={item.id}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6"
            >
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[15px] font-medium text-white">
                    {item.name}
                    {item.company ? (
                      <span className="ml-2 text-[12px] text-white/55">{item.company}</span>
                    ) : null}
                  </p>
                  <p className="mt-0.5 text-[12px] text-white/55">
                    {item.email}
                    {item.phone ? ` Â· ${item.phone}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full border px-3 py-1 font-display text-[10px] uppercase tracking-[0.12em] ${
                      STATUS_STYLE[item.status] ?? STATUS_STYLE.lost
                    }`}
                  >
                    {item.status}
                  </span>
                  <span className="font-display text-[11px] text-white/55">
                    {formatDate(item.created_at)}
                  </span>
                  <span className="text-[var(--accent)] transition-transform group-open:rotate-45">
                    +
                  </span>
                </div>
              </summary>

              <div className="mt-5 border-t border-white/5 pt-5">
                <div className="flex flex-wrap gap-2">
                  {item.services.map((service) => (
                    <span
                      key={service}
                      className="rounded-full border border-white/10 px-3 py-1 font-display text-[10px] uppercase tracking-[0.1em] text-white/55"
                    >
                      {service}
                    </span>
                  ))}
                  {item.budget_range ? (
                    <span className="rounded-full border border-white/10 px-3 py-1 font-display text-[10px] uppercase tracking-[0.1em] text-white/55">
                      {item.budget_range}
                    </span>
                  ) : null}
                  {item.timeline ? (
                    <span className="rounded-full border border-white/10 px-3 py-1 font-display text-[10px] uppercase tracking-[0.1em] text-white/55">
                      {item.timeline}
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 whitespace-pre-wrap text-[14px] leading-[1.8] text-[#cfcfd3]">
                  {item.message}
                </p>
                <a
                  href={`mailto:${item.email}?subject=${encodeURIComponent("Re: your Arch Labs inquiry")}`}
                  className="mt-5 inline-flex rounded-full border border-white/15 px-4 py-2 font-display text-[11px] uppercase tracking-[0.12em] text-white/60 transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                >
                  Reply by email
                </a>

                <form action={updateInquiry} className="mt-5 flex flex-wrap items-end gap-3 border-t border-white/5 pt-5">
                  <input type="hidden" name="id" value={item.id} />
                  <label className="block">
                    <span className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.14em] text-white/55">Status</span>
                    <select
                      name="status"
                      defaultValue={item.status}
                      className="rounded-lg border border-white/10 bg-[#0f1115] px-3 py-2 text-[13px] text-white outline-none focus:border-[var(--accent)]/50"
                    >
                      {STATUSES.map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block min-w-[220px] flex-1">
                    <span className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.14em] text-white/55">Notes</span>
                    <input
                      name="notes"
                      defaultValue={item.notes ?? ""}
                      placeholder="Call summary, next stepâ€¦"
                      className="w-full rounded-lg border border-white/10 bg-[#0f1115] px-3 py-2 text-[13px] text-white placeholder:text-white/55 outline-none focus:border-[var(--accent)]/50"
                    />
                  </label>
                  <button type="submit" className="rounded-full border border-white/15 px-4 py-2 font-display text-[11px] uppercase tracking-[0.12em] text-white/65 transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]">
                    Save
                  </button>
                </form>
              </div>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
