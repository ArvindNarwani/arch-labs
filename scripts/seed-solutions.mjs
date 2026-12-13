// One-time content migration: services + solution packages -> Supabase.
// Run from the project root: node --env-file=.env.local scripts/seed-solutions.mjs
// Idempotent: existing slugs are skipped so portal edits are never overwritten.

import { createClient } from "@supabase/supabase-js";
import { services, solutions } from "../src/lib/data.ts";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}

const admin = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const SERVICE_SLUGS = ["web-development", "seo", "data-annotation"];

async function findItem(type, slug) {
  const { data } = await admin
    .from("content_items")
    .select("id")
    .eq("type", type)
    .eq("slug", slug)
    .maybeSingle();
  return data?.id ?? null;
}

// 1. Services
const serviceIds = {};
for (let i = 0; i < services.length; i++) {
  const service = services[i];
  const slug = SERVICE_SLUGS[i] ?? service.id;
  const existing = await findItem("service", slug);
  if (existing) {
    serviceIds[slug] = existing;
    console.log(`skip   service ${slug} (exists)`);
    continue;
  }
  const { data, error } = await admin
    .from("content_items")
    .insert({
      type: "service",
      slug,
      title: service.title,
      status: "published",
      excerpt: service.description,
      body: { text: service.description },
      sort_order: i,
      published_at: new Date().toISOString(),
    })
    .select("id")
    .single();
  if (error) {
    console.error(`FAIL   service ${slug}: ${error.message}`);
    process.exitCode = 1;
    continue;
  }
  serviceIds[slug] = data.id;
  await admin.from("services").insert({
    content_item_id: data.id,
    pillar: service.pillar,
    summary: service.description,
    deliverables: service.points,
    tools: [],
  });
  console.log(`seed   service ${slug}`);
}

// 2. Solution packages
let solutionIndex = 0;
for (const solution of solutions) {
  const order = solutionIndex++;
  const existing = await findItem("solution", solution.slug);
  if (existing) {
    console.log(`skip   solution ${solution.slug} (exists)`);
    continue;
  }
  const serviceSlug =
    solution.service === "build"
      ? "web-development"
      : solution.service === "grow"
        ? "seo"
        : "data-annotation";
  const match = solution.pricing.match(/(\d[\d,]*)/);
  const startingPrice = match ? Number(match[1].replace(/,/g, "")) : null;

  const { data, error } = await admin
    .from("content_items")
    .insert({
      type: "solution",
      slug: solution.slug,
      title: solution.name,
      status: "published",
      excerpt: solution.description,
      body: { idealFor: solution.idealFor, faqs: solution.faqs },
      sort_order: order,
      published_at: new Date().toISOString(),
    })
    .select("id")
    .single();
  if (error) {
    console.error(`FAIL   solution ${solution.slug}: ${error.message}`);
    process.exitCode = 1;
    continue;
  }
  await admin.from("solutions").insert({
    content_item_id: data.id,
    service_id: serviceIds[serviceSlug] ?? null,
    outcome: solution.outcome,
    inclusions: solution.includes,
    timeline: solution.timeline,
    pricing_model: solution.pricing,
    starting_price: startingPrice,
    currency: "USD",
  });
  console.log(`seed   solution ${solution.slug}`);
}
