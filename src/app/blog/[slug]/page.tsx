import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { blogPosts, brand } from "@/lib/data";
import { categorySlug } from "@/lib/blog";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: `${post.title} | Arch Labs`,
      description: post.excerpt,
      url: `https://arch-labs.studio/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
    },
  };
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const url = `https://arch-labs.studio/blog/${post.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: brand.owner,
      url: "https://arch-labs.studio/about",
    },
    publisher: {
      "@type": "Organization",
      name: brand.name,
      url: "https://arch-labs.studio",
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    keywords: post.tags.join(", "),
    inLanguage: "en",
  };

  return (
    <main className="min-h-screen bg-[#07080a]">
      <JsonLd data={schema} />
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell max-w-[900px]">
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
          <div className="flex flex-wrap items-center gap-3 font-display text-[10px] uppercase tracking-[0.2em] text-white/40">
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

          <div className="mt-10 border-y border-white/10 py-4 font-display text-[12px] text-white/45">
            By <span className="text-white/80">{brand.owner}</span> · {brand.name} ·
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
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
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
                      {r.tags[0]}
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
              ← All posts
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
