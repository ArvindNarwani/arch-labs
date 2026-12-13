export default function Robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/portal", "/staging"],
    },
    sitemap: "https://arch-labs.studio/sitemap.xml",
  };
}
