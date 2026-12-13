import Link from "next/link";
import { notFound } from "next/navigation";
import BlogPostView from "@/components/BlogPostView";
import { toBlogPost, type BlogRow } from "@/lib/cms";
import { getSession } from "@/lib/portal/session";

export default async function PreviewContentPage({
  params,
}: {
  params: { id: string };
}) {
  const { supabase } = await getSession();

  const { data } = await supabase
    .from("content_items")
    .select(
      "type,status,slug,title,excerpt,body,published_at,created_at,blog_posts(category,tags,reading_time)",
    )
    .eq("id", params.id)
    .maybeSingle();

  if (!data) notFound();

  return (
    <div className="max-w-[900px]">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300/25 bg-amber-300/[0.06] px-4 py-3">
        <p className="font-display text-[11px] uppercase tracking-[0.14em] text-amber-100">
          Preview · {data.status.replace("_", " ")} · not visible to the public
        </p>
        <Link
          href={`/portal/content/${params.id}`}
          className="font-display text-[11px] text-white/60 hover:text-white"
        >
          ← Back to editor
        </Link>
      </div>

      {data.type === "blog_post" ? (
        <div className="rounded-2xl border border-white/10 bg-[#08090b] p-6 sm:p-10">
          <BlogPostView post={toBlogPost(data as unknown as BlogRow)} />
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-[14px] text-white/50">
          Public preview is wired for blog posts first. {data.type.replace("_", " ")} templates
          come with the rest of the CMS integration.
        </div>
      )}
    </div>
  );
}
