import type { BlogPost } from "./data";

export function categorySlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export type BlogCategory = { name: string; slug: string; count: number };

export function blogCategories(posts: BlogPost[]): BlogCategory[] {
  const map = new Map<string, BlogCategory>();
  for (const post of posts) {
    const slug = categorySlug(post.category);
    const entry = map.get(slug) ?? { name: post.category, slug, count: 0 };
    entry.count += 1;
    map.set(slug, entry);
  }
  return Array.from(map.values());
}

export function postsByCategory(posts: BlogPost[], slug: string): BlogPost[] {
  return posts.filter((post) => categorySlug(post.category) === slug);
}
