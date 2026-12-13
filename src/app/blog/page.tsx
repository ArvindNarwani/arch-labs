import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getBlogPosts } from "@/lib/cms";
import { blogCategories } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes from Arch Labs on building web products, SEO, performance, and data annotation for AI teams.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/rss.xml" } },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Arch Labs Blog",
  url: "https://arch-labs.studio/blog",
  publisher: {
    "@type": "Organization",
    name: "Arch Labs",
    url: "https://arch-labs.studio",
  },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://arch-labs.studio" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://arch-labs.studio/blog" },
    ],
  },
};

function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const [featured, ...rest] = posts;

  return (
    <main className="min-h-screen bg-[#07080a]">
      <JsonLd data={schema} />
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          <Breadcrumbs items={[{ label: "Blog" }]} />
          <p className="label mb-6">Field notes</p>
          <h1 className="headline max-w-[980px] text-[clamp(2.4rem,6vw,5rem)] text-white">
            Building.
            <br />
            <span className="text-white/35">And what we learn.</span>
          </h1>
          <p className="body-lg mt-6 max-w-[680px]">
            Practical notes on web products, SEO, performance, and data
            annotation. No fluff, no thought-leadership.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {blogCategories(posts).map((category) => (
              <Link
                key={category.slug}
                href={`/blog/category/${category.slug}`}
                className="rounded-full border border-white/15 px-4 py-2 font-display text-[12px] text-white/60 transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
              >
                {category.name} <span className="text-white/30">({category.count})</span>
              </Link>
            ))}
          </div>

          {featured ? (
            <Link
              href={`/blog/${featured.slug}`}
              className="group mt-12 block rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-8 transition-all duration-500 hover:border-[var(--accent)]/30 sm:p-10"
            >
              <div className="flex flex-wrap items-center gap-3 font-display text-[11px] uppercase tracking-[0.18em] text-white/40">
                <span className="rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/[0.06] px-3 py-1.5 text-[var(--accent)]">
                  Featured
                </span>
                {featured.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
                <span>{formatDate(featured.date)}</span>
                <span>{featured.readingTime} read</span>
              </div>
              <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-[720px] text-[15px] leading-[1.85] text-[#a8a8ad]">
                {featured.excerpt}
              </p>
              <span className="mt-7 inline-flex items-center gap-2 font-display text-[13px] text-[var(--accent)]">
                Read the post <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ) : null}

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/25"
              >
                <div className="flex flex-wrap items-center gap-3 font-display text-[10px] uppercase tracking-[0.18em] text-white/40">
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-[var(--accent)]/80">
                      {tag}
                    </span>
                  ))}
                  <span>{post.readingTime} read</span>
                </div>
                <h2 className="mt-5 font-display text-xl font-semibold text-white">
                  {post.title}
                </h2>
                <p className="mt-3 flex-1 text-[14px] leading-[1.8] text-[#a8a8ad]">
                  {post.excerpt}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-display text-[12px] text-white/40">
                  <span>{formatDate(post.date)}</span>
                  <ArrowUpRight className="h-4 w-4 text-white/30 transition-all group-hover:text-[var(--accent)]" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-white/10 bg-white/[0.02] p-8">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
              More coming
            </p>
            <p className="mt-3 max-w-[620px] text-[15px] leading-[1.8] text-[#b8b8bd]">
              We publish when we have something useful to say. Meanwhile, the{" "}
              <Link href="/process" className="text-[var(--accent)] underline">
                process page
              </Link>{" "}
              explains how we work, and the{" "}
              <Link href="/services" className="text-[var(--accent)] underline">
                services pages
              </Link>{" "}
              cover what we do.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
