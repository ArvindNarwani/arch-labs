import { redirect } from "next/navigation";
import { getSession } from "@/lib/portal/session";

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
  lost: "border-white/15 bg-white/[0.03] text-white/40",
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
  created_at: string;
};

export default async function InquiriesPage() {
  const { supabase, profile } = await getSession();
  if (!profile || profile.role === "team_member") redirect("/portal");

  const { data } = await supabase
    .from("inquiries")
    .select("id,name,email,company,phone,services,budget_range,timeline,message,status,created_at")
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

      {inquiries.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-[14px] text-white/40">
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
                      <span className="ml-2 text-[12px] text-white/35">{item.company}</span>
                    ) : null}
                  </p>
                  <p className="mt-0.5 text-[12px] text-white/40">
                    {item.email}
                    {item.phone ? ` · ${item.phone}` : ""}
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
                  <span className="font-display text-[11px] text-white/30">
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
                      className="rounded-full border border-white/10 px-3 py-1 font-display text-[10px] uppercase tracking-[0.1em] text-white/50"
                    >
                      {service}
                    </span>
                  ))}
                  {item.budget_range ? (
                    <span className="rounded-full border border-white/10 px-3 py-1 font-display text-[10px] uppercase tracking-[0.1em] text-white/50">
                      {item.budget_range}
                    </span>
                  ) : null}
                  {item.timeline ? (
                    <span className="rounded-full border border-white/10 px-3 py-1 font-display text-[10px] uppercase tracking-[0.1em] text-white/50">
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
              </div>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
