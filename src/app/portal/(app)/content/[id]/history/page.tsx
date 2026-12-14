import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/portal/session";
import { restoreVersion } from "../../actions";

const FIELDS = [
  "title",
  "slug",
  "excerpt",
  "seo_title",
  "seo_description",
  "body",
  "status",
] as const;

function show(value: unknown): string {
  if (value == null || value === "") return "—";
  if (typeof value === "object") {
    const text = (value as { text?: string }).text;
    return (text || JSON.stringify(value)).slice(0, 140);
  }
  return String(value).slice(0, 140);
}

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

type Version = {
  id: string;
  version_number: number;
  snapshot: Record<string, unknown>;
  change_note: string | null;
  created_at: string;
  author_id: string | null;
};

export default async function ContentHistoryPage({
  params,
}: {
  params: { id: string };
}) {
  const { supabase, profile } = await getSession();
  if (!profile) return null;

  const { data: item } = await supabase
    .from("content_items")
    .select("id,title,status")
    .eq("id", params.id)
    .maybeSingle();
  if (!item) notFound();

  const { data } = await supabase
    .from("content_versions")
    .select("id,version_number,snapshot,change_note,created_at,author_id")
    .eq("content_item_id", item.id)
    .order("version_number", { ascending: false })
    .limit(100);

  const versions = (data ?? []) as Version[];

  return (
    <div className="max-w-[900px]">
      <Link
        href={`/portal/content/${item.id}`}
        className="font-display text-[11px] uppercase tracking-[0.18em] text-white/55 hover:text-white"
      >
        ← Back to editor
      </Link>
      <h1 className="headline mt-3 text-[clamp(1.6rem,3.5vw,2.4rem)] text-white">
        History: {item.title}
      </h1>
      <p className="mt-2 text-[13px] text-white/55">
        {versions.length} saved {versions.length === 1 ? "version" : "versions"} · restoring never deletes history
      </p>

      {versions.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-[14px] text-white/55">
          No versions yet. Open the editor and save.
        </div>
      ) : (
        <ol className="mt-8 space-y-4">
          {versions.map((version, index) => {
            const previous = versions[index + 1]?.snapshot;
            const changes = FIELDS.filter(
              (field) =>
                JSON.stringify(version.snapshot[field] ?? null) !==
                JSON.stringify(previous?.[field] ?? null),
            ).map((field) => ({
              field,
              before: previous?.[field],
              after: version.snapshot[field],
            }));

            return (
              <li key={version.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-[13px] text-white">
                      v{version.version_number}
                      {version.author_id === profile.id ? (
                        <span className="ml-2 text-[11px] text-white/55">you</span>
                      ) : null}
                      {version.change_note ? (
                        <span className="ml-3 text-[12px] font-normal text-white/55">
                          {version.change_note}
                        </span>
                      ) : null}
                    </p>
                    <p className="mt-1 text-[11px] text-white/55">
                      {formatDate(version.created_at)}
                    </p>
                  </div>
                  <form action={restoreVersion}>
                    <input type="hidden" name="id" value={item.id} />
                    <input type="hidden" name="version_id" value={version.id} />
                    <button
                      type="submit"
                      className="rounded-full border border-white/15 px-4 py-2 font-display text-[11px] text-white/60 transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                    >
                      Restore
                    </button>
                  </form>
                </div>

                {changes.length === 0 ? (
                  <p className="mt-4 border-t border-white/5 pt-4 text-[12px] text-white/55">
                    No tracked field changes from the previous version.
                  </p>
                ) : (
                  <dl className="mt-4 space-y-2 border-t border-white/5 pt-4">
                    {changes.map(({ field, before, after }) => (
                      <div key={field} className="grid gap-1 text-[12px] sm:grid-cols-[110px_1fr]">
                        <dt className="font-display uppercase tracking-[0.12em] text-white/55">
                          {field.replace("_", " ")}
                        </dt>
                        <dd className="leading-[1.7] text-white/55">
                          <span className="text-red-200/60 line-through">{show(before)}</span>
                          <span className="mx-2 text-white/55">→</span>
                          <span className="text-[var(--accent)]/80">{show(after)}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
