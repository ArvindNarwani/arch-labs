import { getSession } from "@/lib/portal/session";

type Report = {
  id: string;
  title: string;
  type: string;
  status: string;
  period_start: string | null;
  period_end: string | null;
  created_at: string;
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default async function ReportsPage() {
  const { supabase } = await getSession();

  const { data } = await supabase
    .from("reports")
    .select("id,title,type,status,period_start,period_end,created_at")
    .order("created_at", { ascending: false })
    .limit(100);

  const reports = (data ?? []) as Report[];

  return (
    <div>
      <p className="font-display text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
        Reports
      </p>
      <h1 className="headline mt-3 text-[clamp(1.8rem,4vw,2.8rem)] text-white">
        Report library.
      </h1>
      <p className="mt-3 text-[14px] text-[#a8a8ad]">
        Internal development, SEO, and annotation reports. Never public.
      </p>

      {reports.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-8">
          <p className="text-[14px] text-white/50">No reports yet.</p>
          <p className="mt-2 max-w-[620px] text-[13px] leading-[1.75] text-white/35">
            Upload and review come next, backed by private storage with signed,
            expiring download links.
          </p>
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-white/5 rounded-2xl border border-white/10">
          {reports.map((report) => (
            <li key={report.id} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
              <div>
                <p className="text-[14px] text-white">{report.title}</p>
                <p className="mt-0.5 text-[12px] text-white/35">
                  {report.type}
                  {report.period_start ? ` · ${report.period_start} → ${report.period_end ?? ""}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-white/10 px-3 py-1 font-display text-[10px] uppercase tracking-[0.12em] text-white/45">
                  {report.status.replace("_", " ")}
                </span>
                <span className="font-display text-[11px] text-white/30">
                  {formatDate(report.created_at)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
