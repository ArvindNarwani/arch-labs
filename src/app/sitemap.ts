import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://arch-labs.studio";
  const now = new Date();
  const routes = [
    "",
    "/work",
    "/work/lifeinno",
    "/work/style-by-sajda",
    "/work/performance-seo-overhaul",
    "/process",
    "/about",
    "/security",
    "/cookie-policy",
    "/contact",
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
