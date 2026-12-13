import type { MetadataRoute } from "next";
import { blogPosts, solutions } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://arch-labs.studio";
  const now = new Date();
  const routes = [
    "",
    "/work",
    "/work/lifeinno",
    "/work/style-by-sajda",
    "/work/performance-seo-overhaul",
    "/solutions",
    ...solutions.map((s) => `/solutions/${s.slug}`),
    "/blog",
    ...blogPosts.map((p) => `/blog/${p.slug}`),
    "/process",
    "/about",
    "/security",
    "/cookie-policy",
    "/contact",
    "/get-a-quote",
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
