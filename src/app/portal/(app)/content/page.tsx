import Link from "next/link";
import { getSession } from "@/lib/portal/session";

const STATUS_STYLE: Record<string, string> = {
  draft: "border-white/15 bg-white/[0.03] text-white/55",
  in_review: "border-amber-300/30 bg-amber-300/[0.08] text-amber-200",
  approved: "border-sky-300/30 bg-sky-300/[0.08] text-sky-200",
  published: "border-[var(--accent)]/30 bg-[var(--accent)]/[0.08] text-[var(--accent)]",
  archived: "border-white/10 bg-white/[0.02] text-white/55",
};

type ContentItem = {
  id: string;
  type: string;
  title: string;
  slug: string;
  status: string;
  updated_at: string;
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default async function ContentPage() {
  const { supabase } = await getSession();

  const { data } = await supabase
    .from("content_items")
    .select("id,type,title,slug,status,updated_at")
    .order("updated_at", { ascending: false })
    .limit(100);

  const items = (data ?? []) as ContentItem[];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-display text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
            Content
          </p>
          <h1 className="headline mt-3 text-[clamp(1.8rem,4vw,2.8rem)] text-white">
            Everything editable.
          </h1>
          <p className="mt-3 text-[14px] text-[#a8a8ad]">
            Services, solutions, case studies, blog posts, team, testimonials, FAQs,
            and static pages.
          </p>
        </div>
        <Link href="/portal/content/new" className="btn-primary !px-6 !py-3 !text-[13px]">
          New item
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-8">
          <p className="text-[14px] text-white/55">No content items yet.</p>
          <p className="mt-2 max-w-[620px] text-[13px] leading-[1.75] text-white/55">
            The editor with version history, preview, and approvals is the next
            build. Until then the public site keeps reading its local content.
          </p>
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/10">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 bg-white/[0.01] px-5 py-4"
            >
              <div className="min-w-0">
                <Link
                  href={`/portal/content/${item.id}`}
                  className="text-[14px] text-white hover:text-[var(--accent)]"
                >
                  {item.title}
                </Link>
                <p className="mt-0.5 truncate text-[11px] text-white/55">/{item.slug}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-display text-[10px] uppercase tracking-[0.12em] text-white/55">
                  {item.type.replace("_", " ")}
                </span>
                <span
                  className={`rounded-full border px-3 py-1 font-display text-[10px] uppercase tracking-[0.12em] ${
                    STATUS_STYLE[item.status] ?? STATUS_STYLE.draft
                  }`}
                >
                  {item.status.replace("_", " ")}
                </span>
                <span className="font-display text-[11px] text-white/55">
                  {formatDate(item.updated_at)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
