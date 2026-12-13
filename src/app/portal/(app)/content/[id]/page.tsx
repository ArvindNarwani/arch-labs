import Link from "next/link";
import { notFound } from "next/navigation";
import { allowedActions, type ContentStatus, type TransitionAction } from "@/lib/portal/domain";
import { getSession } from "@/lib/portal/session";
import { saveItem, transitionItem } from "../actions";

const STATUS_LABEL: Record<string, string> = {
  draft: "Draft",
  in_review: "In review",
  approved: "Approved",
  published: "Published",
  archived: "Archived",
};

const STATUS_STYLE: Record<string, string> = {
  draft: "border-white/15 bg-white/[0.03] text-white/50",
  in_review: "border-amber-300/30 bg-amber-300/[0.08] text-amber-200",
  approved: "border-sky-300/30 bg-sky-300/[0.08] text-sky-200",
  published: "border-[var(--accent)]/30 bg-[var(--accent)]/[0.08] text-[var(--accent)]",
  archived: "border-white/10 bg-white/[0.02] text-white/30",
};

const ACTION_LABEL: Record<TransitionAction, string> = {
  submit: "Submit for review",
  approve: "Approve",
  request_changes: "Request changes",
  publish: "Publish",
  unpublish: "Unpublish",
  archive: "Archive",
  restore: "Restore to draft",
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

type ContentItem = {
  id: string;
  type: string;
  title: string;
  slug: string;
  status: string;
  excerpt: string | null;
  body: { text?: string } | null;
  seo_title: string | null;
  seo_description: string | null;
  updated_at: string;
};

export default async function EditContentPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { saved?: string; status?: string; restored?: string; error?: string };
}) {
  const { supabase, profile } = await getSession();
  if (!profile) return null;

  const { data } = await supabase
    .from("content_items")
    .select("id,type,title,slug,status,excerpt,body,seo_title,seo_description,updated_at")
    .eq("id", params.id)
    .maybeSingle();

  if (!data) notFound();
  const item = data as ContentItem;

  const { data: versions } = await supabase
    .from("content_versions")
    .select("id,version_number,change_note,created_at,author_id")
    .eq("content_item_id", item.id)
    .order("version_number", { ascending: false })
    .limit(5);

  const actions = allowedActions(item.status as ContentStatus, profile.role);
  const editable = !["in_review", "approved", "published"].includes(item.status);
  const bodyText = item.body?.text ?? "";

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3 text-[14px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-[var(--accent)]/50 disabled:opacity-50";

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/portal/content" className="font-display text-[11px] uppercase tracking-[0.18em] text-white/35 hover:text-white">
            ← Content
          </Link>
          <h1 className="headline mt-3 max-w-[720px] text-[clamp(1.6rem,3.5vw,2.4rem)] text-white">
            {item.title}
          </h1>
          <p className="mt-2 text-[12px] text-white/35">
            {item.type.replace("_", " ")} · /{item.slug} · updated {formatDate(item.updated_at)}
          </p>
          {item.type === "blog_post" ? (
            <Link
              href={`/portal/content/${item.id}/preview`}
              className="mt-2 inline-flex font-display text-[12px] text-[var(--accent)] hover:underline"
            >
              Preview as published →
            </Link>
          ) : null}
        </div>
        <span
          className={`rounded-full border px-4 py-2 font-display text-[10px] uppercase tracking-[0.14em] ${
            STATUS_STYLE[item.status] ?? STATUS_STYLE.draft
          }`}
        >
          {STATUS_LABEL[item.status] ?? item.status}
        </span>
      </div>

      {searchParams.error ? (
        <p role="alert" className="mt-6 rounded-xl border border-red-400/25 bg-red-400/[0.06] px-4 py-3 text-[13px] text-red-100">
          {searchParams.error}
        </p>
      ) : null}
      {searchParams.saved ? (
        <p className="mt-6 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/[0.06] px-4 py-3 text-[13px] text-white/80">
          Saved as version {searchParams.saved}.
        </p>
      ) : null}
      {searchParams.restored ? (
        <p className="mt-6 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/[0.06] px-4 py-3 text-[13px] text-white/80">
          Restored into version {searchParams.restored}.
        </p>
      ) : null}
      {searchParams.status ? (
        <p className="mt-6 rounded-xl border border-sky-300/25 bg-sky-300/[0.06] px-4 py-3 text-[13px] text-white/80">
          Status is now {STATUS_LABEL[searchParams.status] ?? searchParams.status}.
        </p>
      ) : null}

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <form action={saveItem} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
          <input type="hidden" name="id" value={item.id} />

          <div className="grid gap-5">
            <label className="block">
              <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">Title</span>
              <input name="title" defaultValue={item.title} required disabled={!editable} className={inputClass} />
            </label>

            <label className="block">
              <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">Slug</span>
              <input name="slug" defaultValue={item.slug} disabled={!editable || item.status === "archived"} className={inputClass} />
            </label>

            <label className="block">
              <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">Excerpt</span>
              <textarea name="excerpt" defaultValue={item.excerpt ?? ""} rows={2} disabled={!editable} className={`${inputClass} resize-y`} />
            </label>

            <label className="block">
              <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">Body</span>
              <textarea
                name="body"
                defaultValue={bodyText}
                rows={14}
                disabled={!editable}
                placeholder="Plain text for now. The rich-text editor comes with the CMS integration."
                className={`${inputClass} resize-y leading-[1.7]`}
              />
            </label>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">SEO title</span>
                <input name="seo_title" defaultValue={item.seo_title ?? ""} maxLength={80} disabled={!editable} className={inputClass} />
              </label>
              <label className="block">
                <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">SEO description</span>
                <input name="seo_description" defaultValue={item.seo_description ?? ""} maxLength={180} disabled={!editable} className={inputClass} />
              </label>
            </div>

            <label className="block">
              <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">Change note (optional)</span>
              <input name="change_note" placeholder="What changed?" disabled={!editable} className={inputClass} />
            </label>
          </div>

          {editable ? (
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="submit" className="btn-primary !px-6 !py-3 !text-[13px]">Save version</button>
              <Link href="/portal/content" className="btn-outline !px-6 !py-3 !text-[13px]">Back</Link>
            </div>
          ) : (
            <p className="mt-7 text-[12px] leading-[1.7] text-white/35">
              Locked while {STATUS_LABEL[item.status]?.toLowerCase()}. Use the workflow actions, or request changes, to edit again.
            </p>
          )}
        </form>

        <div className="space-y-5">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <p className="font-display text-[10px] uppercase tracking-[0.22em] text-white/40">Workflow</p>
            <p className="mt-3 text-[13px] leading-[1.7] text-white/55">
              Content only reaches the public site after approval.
            </p>
            <div className="mt-5 space-y-2.5">
              {actions.length === 0 ? (
                <p className="text-[12px] text-white/30">No actions for your role at this stage.</p>
              ) : (
                actions.map((action) => (
                  <form key={action} action={transitionItem}>
                    <input type="hidden" name="id" value={item.id} />
                    <input type="hidden" name="action" value={action} />
                    <button
                      type="submit"
                      className={
                        action === "publish"
                          ? "btn-primary w-full justify-center !px-4 !py-2.5 !text-[12px]"
                          : "w-full rounded-full border border-white/15 px-4 py-2.5 font-display text-[12px] text-white/70 transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                      }
                    >
                      {ACTION_LABEL[action]}
                    </button>
                  </form>
                ))
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-[10px] uppercase tracking-[0.22em] text-white/40">Versions</p>
              <Link href={`/portal/content/${item.id}/history`} className="font-display text-[11px] text-[var(--accent)] hover:underline">
                All
              </Link>
            </div>
            {versions && versions.length ? (
              <ul className="mt-4 space-y-3">
                {versions.map((version) => (
                  <li key={version.id} className="border-b border-white/5 pb-3 last:border-0 last:pb-0">
                    <p className="font-display text-[12px] text-white/70">
                      v{version.version_number}
                      {version.author_id === profile.id ? <span className="ml-2 text-white/30">you</span> : null}
                    </p>
                    <p className="mt-1 text-[11px] text-white/35">
                      {formatDate(version.created_at)}
                      {version.change_note ? ` · ${version.change_note}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-[12px] text-white/30">No versions yet. Saving creates one.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
