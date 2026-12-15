// Growth content: buyer-intent posts -> Supabase.
// Run: node --env-file=.env.local scripts/seed-growth-posts.mjs
// Idempotent: existing slugs are skipped.

import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}

const admin = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const posts = [
  {
    slug: "why-your-business-isnt-showing-on-google",
    title: "Why your business isn't showing on Google",
    excerpt:
      "Usually it's one of four things: no profile, no indexable pages, no clear target, or a slow site. Fix them in this order.",
    category: "SEO",
    tags: ["SEO", "Local SEO", "Small Business"],
    readingTime: "6 min",
    sections: [
      {
        body: [
          "If customers can't find you on Google, the cause is usually boring and fixable. Work through these four in order before paying anyone for \"SEO\".",
        ],
      },
      {
        title: "1. You have no Google Business Profile (or it's unclaimed)",
        body: [
          "For local searches, the map result often appears above the websites. If you are not there, you are invisible for \"near me\" searches even with a good site.",
        ],
        bullets: [
          "Claim or create your profile at business.google.com.",
          "Use the exact business name, category, address, and phone you use everywhere else.",
          "Add hours, photos, and a link to the right page.",
          "Ask happy customers for reviews. Reviews are the ranking factor you control most.",
        ],
      },
      {
        title: "2. Your site can't be indexed",
        body: [
          "Google can only rank pages it is allowed to read. One misconfiguration can hide the whole site.",
        ],
        bullets: [
          "robots.txt disallowing everything (or a \"Disallow: /\" left from staging).",
          "A noindex tag on the page or template.",
          "No sitemap, or a sitemap pointing at pages that no longer exist.",
          "A canonical tag pointing every page at the homepage.",
        ],
      },
      {
        title: "3. You're not targeting anything",
        body: [
          "A homepage that says \"We provide quality services\" gives Google nothing to rank. People search for a service plus a place: \"dental clinic Karachi\", \"WooCommerce developer\", \"image annotation company\".",
          "Give each service its own page with the service name, who it is for, what is included, and where you work. Then let the homepage summarize.",
        ],
      },
      {
        title: "4. The site is slow or broken on mobile",
        body: [
          "Most visitors are on a phone. If the page takes five seconds to show anything, many leave before they read a word, and Google sees the same signals.",
          "Test with PageSpeed Insights. Fix the biggest image and the heaviest script first.",
        ],
      },
      {
        title: "The order to fix it",
        bullets: [
          "Business profile + reviews (fastest local win).",
          "Indexing: robots, noindex, sitemap, canonical.",
          "One page per service, with real content.",
          "Speed and mobile usability.",
          "Then content and links, consistently, for months.",
        ],
      },
      {
        title: "Want a shortcut?",
        body: [
          "Send your URL through our free site check and we will send back the top issues ranked by impact, within 24 hours. No obligation.",
          "Or, if you already know what is broken, get a quote and we will fix it.",
        ],
      },
    ],
  },
  {
    slug: "the-four-second-rule-slow-mobile-site",
    title: "The four-second rule: what a slow mobile site costs you",
    excerpt:
      "Most visitors give up after about four seconds on mobile. Here is what makes a site slow and what to fix first.",
    category: "SEO",
    tags: ["Performance", "Core Web Vitals"],
    readingTime: "5 min",
    sections: [
      {
        body: [
          "Speed is not a technical vanity metric. It is the time between a visitor arriving and deciding whether to stay. On a phone, that window is short.",
        ],
      },
      {
        title: "What actually makes a site slow",
        bullets: [
          "Unoptimized images: a 4 MB hero photo where 150 KB would look the same.",
          "Too much JavaScript: chat widgets, tag managers, sliders, and animation libraries loaded on every page.",
          "Render-blocking files: fonts and scripts that must load before anything appears.",
          "No caching or CDN, so every visitor waits for your server.",
          "Layout shift: the page jumps while loading, and people tap the wrong thing.",
        ],
      },
      {
        title: "How to check in 10 minutes",
        bullets: [
          "Run pagespeed.web.dev on your homepage and one product or service page, on mobile.",
          "Open your site on your own phone over mobile data, not office Wi-Fi.",
          "Find the largest image on the page and check its file size.",
          "Count the third-party scripts in the page source (chat, pixels, analytics, fonts).",
        ],
      },
      {
        title: "What to fix first",
        bullets: [
          "Compress and resize the hero image; serve WebP.",
          "Lazy-load everything below the first screen.",
          "Remove or defer scripts you do not use.",
          "Set width and height on images to stop layout shift.",
          "Cache static assets and serve from a CDN.",
        ],
      },
      {
        title: "The compounding effect",
        body: [
          "A one-second improvement rarely feels dramatic in a single visit. Across hundreds of visits it changes how many people read your offer, how many trust it, and how many inquire. It also helps rankings, because speed is part of what Google measures.",
        ],
      },
      {
        title: "Want us to check it?",
        body: [
          "Our free site check covers speed, mobile usability, search visibility, conversion path, and trust. Send your URL and we will reply with a prioritized list within 24 hours.",
        ],
      },
    ],
  },
];

for (const post of posts) {
  const { data: existing } = await admin
    .from("content_items")
    .select("id")
    .eq("type", "blog_post")
    .eq("slug", post.slug)
    .maybeSingle();

  if (existing) {
    console.log(`skip   ${post.slug}`);
    continue;
  }

  const { data: item, error } = await admin
    .from("content_items")
    .insert({
      type: "blog_post",
      slug: post.slug,
      title: post.title,
      status: "published",
      excerpt: post.excerpt,
      body: { sections: post.sections },
      seo_title: post.title,
      seo_description: post.excerpt,
      published_at: new Date().toISOString(),
    })
    .select("id")
    .single();

  if (error || !item) {
    console.error(`FAIL   ${post.slug}: ${error?.message}`);
    process.exitCode = 1;
    continue;
  }

  await admin.from("blog_posts").insert({
    content_item_id: item.id,
    category: post.category,
    tags: post.tags,
    reading_time: post.readingTime,
  });
  console.log(`seed   ${post.slug}`);
}
