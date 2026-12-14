import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getBlogPosts } from "@/lib/cms";
import { blogCategories, categorySlug, postsByCategory } from "@/lib/blog";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return blogCategories(posts).map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const posts = await getBlogPosts();
  const category = blogCategories(posts).find((c) => c.slug === params.slug);
  if (!category) return {};
  return {
    title: `${category.name} posts`,
    description: `Arch Labs articles about ${category.name.toLowerCase()} — practical notes from real projects.`,
    alternates: { canonical: `/blog/category/${category.slug}` },
  };
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function BlogCategoryPage({ params }: Props) {
  const allPosts = await getBlogPosts();
  const category = blogCategories(allPosts).find((c) => c.slug === params.slug);
  if (!category) notFound();

  const posts = postsByCategory(allPosts, params.slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.name} posts`,
    url: `https://arch-labs.studio/blog/category/${category.slug}`,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://arch-labs.studio" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://arch-labs.studio/blog" },
        {
          "@type": "ListItem",
          position: 3,
          name: category.name,
          item: `https://arch-labs.studio/blog/category/${category.slug}`,
        },
      ],
    },
  };

  return (
    <main className="min-h-screen bg-[#07080a]">
      <JsonLd data={schema} />
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          <Breadcrumbs
            items={[
              { label: "Blog", href: "/blog" },
              { label: category.name },
            ]}
          />
          <p className="label mb-6">Category</p>
          <h1 className="headline text-[clamp(2.4rem,6vw,4.8rem)] text-white">
            {category.name}
          </h1>
          <p className="body-lg mt-5 max-w-[640px]">
            {category.count} {category.count === 1 ? "article" : "articles"} on{" "}
            {category.name.toLowerCase()} from the Arch Labs team.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/25"
              >
                <div className="flex flex-wrap items-center gap-3 font-display text-[10px] uppercase tracking-[0.18em] text-white/55">
                  <span className="text-[var(--accent)]/80">{post.category}</span>
                  <span>{formatDate(post.date)}</span>
                  <span>{post.readingTime} read</span>
                </div>
                <h2 className="mt-5 font-display text-xl font-semibold text-white">
                  {post.title}
                </h2>
                <p className="mt-3 flex-1 text-[14px] leading-[1.8] text-[#a8a8ad]">
                  {post.excerpt}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-display text-[12px] text-white/55">
                  <span>Read post</span>
                  <ArrowUpRight className="h-4 w-4 text-white/55 transition-all group-hover:text-[var(--accent)]" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-5">
            <Link href="/blog" className="font-display text-sm text-[var(--accent)] hover:underline">
              ← All posts
            </Link>
            {blogCategories(allPosts)
              .filter((c) => c.slug !== categorySlug(category.name))
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/blog/category/${c.slug}`}
                  className="font-display text-sm text-white/55 hover:text-white"
                >
                  {c.name}
                </Link>
              ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
