import { can } from "@/lib/portal/domain";
import { getSession } from "@/lib/portal/session";
import { downloadReport, reviewReport, uploadReport } from "./actions";

type Report = {
  id: string;
  title: string;
  type: string;
  status: string;
  period_start: string | null;
  period_end: string | null;
  created_at: string;
};

const TYPE_LABEL: Record<string, string> = {
  development: "Development",
  seo: "SEO",
  annotation: "Annotation",
};

const STATUS_STYLE: Record<string, string> = {
  submitted: "border-amber-300/30 bg-amber-300/[0.08] text-amber-200",
  under_review: "border-sky-300/30 bg-sky-300/[0.08] text-sky-200",
  approved: "border-[var(--accent)]/30 bg-[var(--accent)]/[0.08] text-[var(--accent)]",
  rejected: "border-red-400/25 bg-red-400/[0.06] text-red-200",
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3 text-[14px] text-white placeholder:text-white/55 outline-none transition-colors focus:border-[var(--accent)]/50";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default async function ReportsPage({
  searchParams,
}: {
  searchParams: { uploaded?: string; saved?: string; error?: string };
}) {
  const { supabase, profile } = await getSession();
  if (!profile) return null;

  const { data } = await supabase
    .from("reports")
    .select("id,title,type,status,period_start,period_end,created_at")
    .order("created_at", { ascending: false })
    .limit(100);

  const reports = (data ?? []) as Report[];
  const canUpload = can(profile.role, "reports.upload");
  const canReview = can(profile.role, "reports.review");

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

      {searchParams.uploaded ? (
        <p className="mt-6 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/[0.06] px-4 py-3 text-[13px] text-white/80">
          Report uploaded.
        </p>
      ) : null}
      {searchParams.saved ? (
        <p className="mt-6 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/[0.06] px-4 py-3 text-[13px] text-white/80">
          Review saved.
        </p>
      ) : null}
      {searchParams.error ? (
        <p role="alert" className="mt-6 rounded-xl border border-red-400/25 bg-red-400/[0.06] px-4 py-3 text-[13px] text-red-100">
          {searchParams.error}
        </p>
      ) : null}

      {canUpload ? (
        <form
          action={uploadReport}
          className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8"
        >
          <p className="font-display text-[10px] uppercase tracking-[0.22em] text-white/55">
            Upload a report
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">
                Title
              </span>
              <input name="title" placeholder="Defaults to the file name" className={inputClass} />
            </label>
            <label className="block">
              <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">
                Type
              </span>
              <select name="type" className={inputClass}>
                <option value="development">Development</option>
                <option value="seo">SEO</option>
                <option value="annotation">Annotation</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">
                Period start
              </span>
              <input type="date" name="period_start" className={inputClass} />
            </label>
            <label className="block">
              <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">
                Period end
              </span>
              <input type="date" name="period_end" className={inputClass} />
            </label>
          </div>
          <label className="mt-4 block">
            <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">
              File (PDF, CSV, TXT, MD, JSON, DOCX, PNG, JPG Â· max 10 MB)
            </span>
            <input
              type="file"
              name="file"
              required
              accept=".pdf,.csv,.txt,.md,.json,.docx,.png,.jpg,.jpeg"
              className="w-full cursor-pointer rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3 text-[13px] text-white/60 file:mr-4 file:rounded-full file:border-0 file:bg-[var(--accent)] file:px-4 file:py-2 file:font-display file:text-[11px] file:font-semibold file:text-[#0a0a0a]"
            />
          </label>
          <button type="submit" className="btn-primary mt-5 !px-6 !py-3 !text-[13px]">
            Upload report
          </button>
        </form>
      ) : null}

      {reports.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-8">
          <p className="text-[14px] text-white/55">No reports yet.</p>
          <p className="mt-2 max-w-[620px] text-[13px] leading-[1.75] text-white/55">
            Uploaded reports appear here with a private, expiring download link.
          </p>
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-white/5 rounded-2xl border border-white/10">
          {reports.map((report) => (
            <li key={report.id} className="px-5 py-4 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[14px] text-white">{report.title}</p>
                  <p className="mt-0.5 text-[12px] text-white/55">
                    {TYPE_LABEL[report.type] ?? report.type}
                    {report.period_start
                      ? ` Â· ${report.period_start} â†’ ${report.period_end ?? "now"}`
                      : ""}
                    {" Â· "}
                    {formatDate(report.created_at)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full border px-3 py-1 font-display text-[10px] uppercase tracking-[0.12em] ${
                      STATUS_STYLE[report.status] ?? STATUS_STYLE.submitted
                    }`}
                  >
                    {report.status.replace("_", " ")}
                  </span>
                  <form action={downloadReport}>
                    <input type="hidden" name="id" value={report.id} />
                    <button
                      type="submit"
                      className="rounded-full border border-white/15 px-3.5 py-1.5 font-display text-[10px] uppercase tracking-[0.12em] text-white/60 transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                    >
                      Download
                    </button>
                  </form>
                  {canReview && ["submitted", "under_review"].includes(report.status) ? (
                    <>
                      <form action={reviewReport}>
                        <input type="hidden" name="id" value={report.id} />
                        <input type="hidden" name="decision" value="approved" />
                        <button
                          type="submit"
                          className="rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/[0.06] px-3.5 py-1.5 font-display text-[10px] uppercase tracking-[0.12em] text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[#0a0a0a]"
                        >
                          Approve
                        </button>
                      </form>
                      <form action={reviewReport}>
                        <input type="hidden" name="id" value={report.id} />
                        <input type="hidden" name="decision" value="rejected" />
                        <button
                          type="submit"
                          className="rounded-full border border-red-400/25 px-3.5 py-1.5 font-display text-[10px] uppercase tracking-[0.12em] text-red-200 transition-colors hover:bg-red-400/10"
                        >
                          Reject
                        </button>
                      </form>
                    </>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
