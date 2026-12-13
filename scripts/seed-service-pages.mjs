// One-time migration: service page content -> Supabase.
// Run from the project root: node --env-file=.env.local scripts/seed-service-pages.mjs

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

const pages = {
  "web-development": {
    headline: "Web products that are fast, polished, and built to last.",
    label: "Build / Web Development",
    quoteService: "Web Development",
    whoFor: [
      "Businesses that need a credible, high-converting website",
      "Teams building a custom portal, dashboard, or web app",
      "E-commerce brands that want a smooth shopping experience",
      "Founders who want production-ready quality, not templates",
    ],
    deliverables: [
      "Custom websites & landing pages",
      "Full-stack web apps, portals & dashboards",
      "WordPress / WooCommerce builds",
      "API integrations & CMS setup",
      "Performance, accessibility & SEO-ready foundations",
      "Deployment, handover & support",
    ],
    steps: [
      "Discovery & scope — goals, users, and success metrics",
      "UX/UI & architecture — clear structure before code",
      "Build in fast iterations — visible progress every week",
      "QA & launch — performance, security, and a smooth handover",
    ],
    faqs: [
      {
        q: "How long does a project take?",
        a: "A marketing site is usually 3–5 weeks. A custom web app or portal is 6–10 weeks. We confirm the timeline after Discovery.",
      },
      {
        q: "Do you work with WordPress as well as custom code?",
        a: "Yes. We build WordPress/WooCommerce when it fits and custom Next.js when you need performance or bespoke workflows.",
      },
      {
        q: "Who owns the code and accounts?",
        a: "You do. Source code, hosting, and domain accounts are handed over at launch.",
      },
    ],
  },
  seo: {
    headline: "Get found. Load fast. Turn traffic into growth.",
    label: "Grow / SEO & Performance",
    quoteService: "SEO & Performance",
    whoFor: [
      "Websites that load slowly or fail Core Web Vitals",
      "Businesses not showing up for the right searches",
      "Teams launching a new site that needs a strong SEO foundation",
      "Anyone who wants measurable, compounding organic growth",
    ],
    deliverables: [
      "Technical SEO audits & fixes",
      "Core Web Vitals & speed optimization",
      "On-page SEO & content structure",
      "Indexing, metadata & schema setup",
      "Analytics setup & reporting",
      "Conversion-focused recommendations",
    ],
    steps: [
      "Audit — find the real technical and content blockers",
      "Prioritize — fix what moves the needle first",
      "Implement — speed, structure, and on-page improvements",
      "Measure — track rankings, traffic, and conversions",
    ],
    faqs: [
      {
        q: "How long until SEO shows results?",
        a: "Technical fixes can show in weeks. Rankings and traffic usually take 3–6 months, depending on competition and content.",
      },
      {
        q: "Do you guarantee page-one rankings?",
        a: "No. Anyone who guarantees a position is guessing. We commit to the work, track leading indicators, and report the evidence.",
      },
      {
        q: "Can you work with our developer?",
        a: "Yes. We deliver a prioritized fix list, or implement the changes ourselves.",
      },
    ],
  },
  "data-annotation": {
    headline: "Precise data labeling that trains smarter AI.",
    label: "Train / Data Annotation for AI",
    quoteService: "Data Annotation",
    whoFor: [
      "AI/ML teams that need reliable labeled data",
      "Startups building computer vision or NLP products",
      "Companies that need secure, NDA-ready data handling",
      "Teams that need scalable throughput without sacrificing quality",
    ],
    deliverables: [
      "Image, text & document annotation",
      "Bounding boxes, classification, tagging & extraction",
      "Clear labeling guidelines & edge-case handling",
      "Multi-pass QA & accuracy checks",
      "Secure handling and NDA-ready workflows",
      "Scalable delivery for growing datasets",
    ],
    steps: [
      "Guidelines — define labels, edge cases, and quality targets",
      "Pilot batch — calibrate quality before scaling",
      "Annotate & QA — multi-pass review for consistency",
      "Deliver — structured, ready-to-train datasets",
    ],
    faqs: [
      {
        q: "What data types do you handle?",
        a: "Image, text, and document annotation today. Video and audio are scoped case by case.",
      },
      {
        q: "How is quality measured?",
        a: "Multi-pass QA against an agreed sample, with an error breakdown by label and edge case.",
      },
      {
        q: "How is our data protected?",
        a: "NDA, private storage with restricted access, and deletion on request. See the Security page for details.",
      },
    ],
  },
};

for (const [slug, page] of Object.entries(pages)) {
  const { data: item } = await admin
    .from("content_items")
    .select("id")
    .eq("type", "service")
    .eq("slug", slug)
    .maybeSingle();

  if (!item) {
    console.error(`FAIL service ${slug} not found. Run seed-solutions first.`);
    process.exitCode = 1;
    continue;
  }

  const { error: itemError } = await admin
    .from("content_items")
    .update({
      excerpt: page.headline,
      body: {
        headline: page.headline,
        label: page.label,
        quoteService: page.quoteService,
        steps: page.steps,
        faqs: page.faqs,
      },
    })
    .eq("id", item.id);
  if (itemError) {
    console.error(`FAIL item ${slug}: ${itemError.message}`);
    process.exitCode = 1;
    continue;
  }

  const { error: metaError } = await admin
    .from("services")
    .update({ who_for: page.whoFor, deliverables: page.deliverables })
    .eq("content_item_id", item.id);
  if (metaError) {
    console.error(`FAIL meta ${slug}: ${metaError.message}`);
    process.exitCode = 1;
    continue;
  }

  console.log(`seed   service page ${slug}`);
}
