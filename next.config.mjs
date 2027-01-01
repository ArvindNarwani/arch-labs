const isProd = process.env.NODE_ENV === "production";

// Next.js App Router requires inline scripts/styles for hydration, and the
// consent-gated analytics + Turnstile widget load from these origins.
// Keep this list in sync with docs/ENVIRONMENT.md when adding integrations.
const contentSecurityPolicy = [
  "default-src 'self'",
  [
    "script-src 'self'",
    "'unsafe-inline'",
    ...(isProd ? [] : ["'unsafe-eval'"]),
    "https://challenges.cloudflare.com",
    "https://www.googletagmanager.com",
    "https://plausible.io",
  ].join(" "),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://images.unsplash.com https://www.googletagmanager.com https://www.google-analytics.com",
  "font-src 'self' data:",
  [
    "connect-src 'self'",
    "https://raw.githack.com",
    "https://raw.githubusercontent.com",
    "https://challenges.cloudflare.com",
    "https://plausible.io",
    "https://www.google-analytics.com",
    "https://region1.google-analytics.com",
    ...(isProd ? [] : ["ws:", "wss:", "http://localhost:*"]),
  ].join(" "),
  "frame-src https://challenges.cloudflare.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  transpilePackages: ["three"],
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/case-studies", destination: "/work", statusCode: 301 },
      { source: "/case-studies/:slug", destination: "/work/:slug", statusCode: 301 },
      { source: "/work/style-by-sajda", destination: "/work", statusCode: 301 },
      { source: "/privacy-policy", destination: "/privacy", statusCode: 301 },
    ];
  },
};

export default nextConfig;
