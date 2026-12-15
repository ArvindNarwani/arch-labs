import Link from "next/link";
import { ArrowUpRight, ClipboardCheck, FileText, Inbox, Target } from "lucide-react";
import { getSession } from "@/lib/portal/session";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default async function PortalDashboard() {
  const { supabase, profile } = await getSession();
  if (!profile) return null;

  const content = await supabase
    .from("content_items")
    .select("*", { count: "exact", head: true });

  let inquiryCount = 0;
  let leadCount = 0;
  let pendingReports = 0;
  let recent: {
    id: string;
    name: string;
    email: string;
    services: string[];
    status: string;
    created_at: string;
  }[] = [];

  if (profile.role !== "team_member") {
    const [inq, rep, lead, latest] = await Promise.all([
      supabase.from("inquiries").select("*", { count: "exact", head: true }),
      supabase
        .from("reports")
        .select("*", { count: "exact", head: true })
        .in("status", ["submitted", "under_review"]),
      supabase
        .from("leads")
        .select("*", { count: "exact", head: true })
        .in("status", ["new", "contacted", "replied", "qualified"]),
      supabase
        .from("inquiries")
        .select("id,name,email,services,status,created_at")
        .order("created_at", { ascending: false })
        .limit(5),
    ]);
    inquiryCount = inq.count ?? 0;
    leadCount = lead.count ?? 0;
    pendingReports = rep.count ?? 0;
    recent = latest.data ?? [];
  }

  const cards = [
    {
      label: "Content items",
      value: content.count ?? 0,
      href: "/portal/content",
      Icon: FileText,
      show: true,
    },
    {
      label: "Inquiries",
      value: inquiryCount,
      href: "/portal/inquiries",
      Icon: Inbox,
      show: profile.role !== "team_member",
    },
    {
      label: "Active leads",
      value: leadCount,
      href: "/portal/leads",
      Icon: Target,
      show: profile.role !== "team_member",
    },
    {
      label: "Reports awaiting review",
      value: pendingReports,
      href: "/portal/reports",
      Icon: ClipboardCheck,
      show: profile.role !== "team_member",
    },
  ].filter((card) => card.show);

  return (
    <div>
      <p className="font-display text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
        Dashboard
      </p>
      <h1 className="headline mt-3 text-[clamp(1.8rem,4vw,2.8rem)] text-white">
        Welcome back{profile.name ? `, ${profile.name.split(" ")[0]}` : ""}.
      </h1>
      <p className="mt-3 max-w-[620px] text-[14px] leading-[1.8] text-[#a8a8ad]">
        One source of truth for content, approvals, reports, and inquiries.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ label, value, href, Icon }) => (
          <Link
            key={label}
            href={href}
            className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-[var(--accent)]/30"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.06] text-[var(--accent)]">
                <Icon className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-4 w-4 text-white/55 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
            </div>
            <p className="mt-5 font-display text-3xl font-semibold text-white">{value}</p>
            <p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-white/55">{label}</p>
          </Link>
        ))}
      </div>

      {profile.role !== "team_member" ? (
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-lg font-semibold text-white">Latest inquiries</h2>
            <Link href="/portal/inquiries" className="font-display text-[12px] text-[var(--accent)] hover:underline">
              View all
            </Link>
          </div>

          {recent.length === 0 ? (
            <p className="mt-5 text-[14px] text-white/55">
              No inquiries yet. They appear here as soon as someone submits a form.
            </p>
          ) : (
            <ul className="mt-5 divide-y divide-white/5">
              {recent.map((item) => (
                <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                  <div>
                    <p className="text-[14px] text-white">{item.name}</p>
                    <p className="mt-0.5 text-[12px] text-white/55">{item.email}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full border border-white/10 px-3 py-1 font-display text-[10px] uppercase tracking-[0.12em] text-white/55">
                      {item.status}
                    </span>
                    <span className="font-display text-[11px] text-white/55">
                      {formatDate(item.created_at)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}

      <div className="mt-8 rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.04] p-6 sm:p-8">
        <h2 className="font-display text-lg font-semibold text-white">Build status</h2>
        <p className="mt-2 max-w-[680px] text-[14px] leading-[1.8] text-[#b8b8bd]">
          Auth, roles, the shell, and read views are live. Next: the content
          editor with version history and approvals, report uploads with signed
          URLs, and the inquiry inbox actions.
        </p>
      </div>
    </div>
  );
}
