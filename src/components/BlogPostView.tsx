import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { brand, type BlogPost } from "@/lib/data";
import { categorySlug } from "@/lib/blog";

function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogPostView({
  post,
  related = [],
}: {
  post: BlogPost;
  related?: BlogPost[];
}) {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Blog", href: "/blog" },
          {
            label: post.category,
            href: `/blog/category/${categorySlug(post.category)}`,
          },
          { label: post.title },
        ]}
      />
      <div className="flex flex-wrap items-center gap-3 font-display text-[10px] uppercase tracking-[0.2em] text-white/55">
        {post.tags.map((tag) => (
          <span key={tag} className="text-[var(--accent)]/80">
            {tag}
          </span>
        ))}
        <span>{formatDate(post.date)}</span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3 w-3" /> {post.readingTime}
        </span>
      </div>
      <h1 className="headline mt-6 text-[clamp(2.2rem,5.5vw,4.2rem)] text-white">
        {post.title}
      </h1>
      <p className="body-lg mt-5">{post.excerpt}</p>

      <div className="mt-10 border-y border-white/10 py-4 font-display text-[12px] text-white/55">
        By <span className="text-white/80">{brand.owner}</span> Â· {brand.name} Â·
        Karachi, Pakistan
      </div>

      <article className="mt-10 space-y-10">
        {post.sections.map((section, index) => (
          <div key={`${section.title ?? "section"}-${index}`}>
            {section.title ? (
              <h2 className="font-display text-2xl font-semibold text-white">
                {section.title}
              </h2>
            ) : null}
            {section.body?.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-4 text-[16px] leading-[1.95] text-[#b8b8bd]"
              >
                {paragraph}
              </p>
            ))}
            {section.bullets ? (
              <ul className="mt-5 space-y-3">
                {section.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-[15px] leading-[1.85] text-[#b8b8bd]"
                  >
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    {bullet}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </article>

      <div className="mt-14 rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.04] p-8">
        <h2 className="font-display text-xl font-semibold text-white">
          Have a project like this?
        </h2>
        <p className="mt-2 text-[14px] text-[#b8b8bd]">
          Tell us what you&apos;re building. We reply within 24 hours.
        </p>
        <Link href="/get-a-quote" className="btn-primary mt-5 !px-6 !py-3 !text-[13px]">
          Get a quote <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {related.length ? (
        <div className="mt-14">
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-white/55">
            Keep reading
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="group rounded-xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-[var(--accent)]/25"
              >
                <p className="font-display text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]/70">
                  {r.tags[0] ?? r.category}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {r.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.75] text-[#a8a8ad]">
                  {r.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-12">
        <Link href="/blog" className="font-display text-sm text-[var(--accent)] hover:underline">
          â† All posts
        </Link>
      </div>
    </>
  );
}
