import type { MetadataRoute } from "next";
import { blogCategories } from "@/lib/blog";
import { getBlogPosts, getCaseStudies, getSolutions } from "@/lib/cms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://arch-labs.studio";
  const now = new Date();
  const posts = await getBlogPosts();
  const solutions = await getSolutions();
  const projects = await getCaseStudies();
  const routes = [
    "",
    "/work",
    ...projects.map((p) => `/work/${p.slug}`),
    "/solutions",
    ...solutions.map((s) => `/solutions/${s.slug}`),
    "/blog",
    ...posts.map((p) => `/blog/${p.slug}`),
    ...blogCategories(posts).map((c) => `/blog/category/${c.slug}`),
    "/process",
    "/about",
    "/security",
    "/cookie-policy",
    "/contact",
    "/get-a-quote",
    "/audit",
    "/services",
    "/services/web-development",
    "/services/seo",
    "/services/data-annotation",
    "/privacy",
    "/terms",
  ];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/services" || route === "/work" ? 0.9 : 0.7,
  }));
}
