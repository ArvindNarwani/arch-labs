import { cache } from "react";
import { blogPosts as fallbackPosts, type BlogPost } from "@/lib/data";
import { createPublicClient } from "@/lib/supabase/public";

type BlogMeta = {
  category: string | null;
  tags: string[] | null;
  reading_time: string | null;
};

export type BlogRow = {
  slug: string;
  title: string;
  excerpt: string | null;
  body: { sections?: BlogPost["sections"] } | null;
  published_at: string | null;
  created_at?: string | null;
  blog_posts: BlogMeta | BlogMeta[] | null;
};

function metaOf(row: BlogRow): BlogMeta | null {
  const meta = row.blog_posts;
  if (!meta) return null;
  return Array.isArray(meta) ? (meta[0] ?? null) : meta;
}

export function toBlogPost(row: BlogRow): BlogPost {
  const meta = metaOf(row);
  const date = row.published_at ?? row.created_at ?? null;
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt ?? "",
    date: date ? date.slice(0, 10) : new Date().toISOString().slice(0, 10),
    readingTime: meta?.reading_time ?? "3 min",
    category: meta?.category ?? "Notes",
    tags: meta?.tags ?? [],
    sections: row.body?.sections ?? [],
  };
}

/**
 * Published blog posts from Supabase, falling back to the local content only
 * when the CMS is unavailable. An empty database is a valid (empty) result.
 */
export const getBlogPosts = cache(async (): Promise<BlogPost[]> => {
  const supabase = createPublicClient();
  if (!supabase) return fallbackPosts;

  try {
    const { data, error } = await supabase
      .from("content_items")
      .select("slug,title,excerpt,body,published_at,created_at,blog_posts(category,tags,reading_time)")
      .eq("type", "blog_post")
      .eq("status", "published")
      .eq("noindex", false)
      .order("published_at", { ascending: false });

    if (error || !data) return fallbackPosts;

    return (data as unknown as BlogRow[]).map(toBlogPost);
  } catch {
    return fallbackPosts;
  }
});

export const getBlogPost = cache(
  async (slug: string): Promise<BlogPost | undefined> => {
    const posts = await getBlogPosts();
    return posts.find((post) => post.slug === slug);
  },
);
