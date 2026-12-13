// One-time content migration: local blog posts -> Supabase.
// Run from the project root: node --env-file=.env.local scripts/seed-blog.mjs
// Requires node_modules (run it from the build mirror if the source folder has none).
// Idempotent: existing slugs are skipped so portal edits are never overwritten.

import { createClient } from "@supabase/supabase-js";
import { blogPosts } from "../src/lib/data.ts";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}

const admin = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});

let seeded = 0;
let skipped = 0;

for (const post of blogPosts) {
  const { data: existing } = await admin
    .from("content_items")
    .select("id")
    .eq("type", "blog_post")
    .eq("slug", post.slug)
    .maybeSingle();

  if (existing) {
    skipped += 1;
    console.log(`skip   ${post.slug} (exists)`);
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
      published_at: new Date(`${post.date}T00:00:00Z`).toISOString(),
    })
    .select("id")
    .single();

  if (error || !item) {
    console.error(`FAIL   ${post.slug}: ${error?.message}`);
    process.exitCode = 1;
    continue;
  }

  const { error: metaError } = await admin.from("blog_posts").insert({
    content_item_id: item.id,
    category: post.category,
    tags: post.tags,
    reading_time: post.readingTime,
  });

  if (metaError) {
    console.error(`FAIL   ${post.slug} meta: ${metaError.message}`);
    process.exitCode = 1;
    continue;
  }

  seeded += 1;
  console.log(`seed   ${post.slug}`);
}

console.log(`\n${seeded} seeded, ${skipped} skipped.`);
