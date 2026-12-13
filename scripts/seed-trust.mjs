// One-time migration: testimonials + FAQs -> Supabase.
// Run from the project root: node --env-file=.env.local scripts/seed-trust.mjs
// Idempotent: existing slugs are skipped.

import { createClient } from "@supabase/supabase-js";
import { faqs, testimonials } from "../src/lib/data.ts";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}

const admin = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);

async function exists(type, slug) {
  const { data } = await admin
    .from("content_items")
    .select("id")
    .eq("type", type)
    .eq("slug", slug)
    .maybeSingle();
  return Boolean(data);
}

for (const [index, item] of testimonials.entries()) {
  const slug = slugify(item.name);
  if (await exists("testimonial", slug)) {
    console.log(`skip   testimonial ${slug}`);
    continue;
  }
  const { data, error } = await admin
    .from("content_items")
    .insert({
      type: "testimonial",
      slug,
      title: item.name,
      status: "published",
      excerpt: item.quote,
      body: { text: item.quote },
      sort_order: index,
      published_at: new Date().toISOString(),
    })
    .select("id")
    .single();
  if (error) {
    console.error(`FAIL   testimonial ${slug}: ${error.message}`);
    process.exitCode = 1;
    continue;
  }
  await admin.from("testimonials").insert({
    content_item_id: data.id,
    quote: item.quote,
    person_name: item.name,
    person_role: item.role,
    permission_obtained: false,
  });
  console.log(`seed   testimonial ${slug}`);
}

for (const [index, item] of faqs.entries()) {
  const slug = slugify(item.q);
  if (await exists("faq", slug)) {
    console.log(`skip   faq ${slug}`);
    continue;
  }
  const { data, error } = await admin
    .from("content_items")
    .insert({
      type: "faq",
      slug,
      title: item.q,
      status: "published",
      excerpt: item.a,
      body: { text: item.a },
      sort_order: index,
      published_at: new Date().toISOString(),
    })
    .select("id")
    .single();
  if (error) {
    console.error(`FAIL   faq ${slug}: ${error.message}`);
    process.exitCode = 1;
    continue;
  }
  await admin.from("faqs").insert({
    content_item_id: data.id,
    question: item.q,
    answer: item.a,
  });
  console.log(`seed   faq ${slug}`);
}
