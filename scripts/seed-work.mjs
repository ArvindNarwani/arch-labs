// One-time migration: work items -> Supabase.
// Run from the project root: node --env-file=.env.local scripts/seed-work.mjs
// Idempotent: existing slugs are skipped.

import { createClient } from "@supabase/supabase-js";
import { projects } from "../src/lib/data.ts";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}

const admin = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});

for (const [index, project] of projects.entries()) {
  const { data: existing } = await admin
    .from("content_items")
    .select("id")
    .eq("type", "case_study")
    .eq("slug", project.slug)
    .maybeSingle();

  if (existing) {
    console.log(`skip   work ${project.slug} (exists)`);
    continue;
  }

  const { data: item, error } = await admin
    .from("content_items")
    .insert({
      type: "case_study",
      slug: project.slug,
      title: project.name,
      status: "published",
      excerpt: project.description,
      body: { text: project.description },
      sort_order: index,
      published_at: new Date().toISOString(),
    })
    .select("id")
    .single();

  if (error || !item) {
    console.error(`FAIL   work ${project.slug}: ${error?.message}`);
    process.exitCode = 1;
    continue;
  }

  const { error: metaError } = await admin.from("case_studies").insert({
    content_item_id: item.id,
    client_name: project.name,
    anonymized: false,
    // Owner must confirm written permission for each named client.
    permission_obtained: false,
    challenge: project.challenge,
    solution: project.solution,
    results: project.results,
    tools: project.tags,
    category: project.category,
    outcome: project.outcome,
    live_url: project.href || null,
    hero_image_url: project.image,
  });

  if (metaError) {
    console.error(`FAIL   work ${project.slug} meta: ${metaError.message}`);
    process.exitCode = 1;
    continue;
  }

  console.log(`seed   work ${project.slug}`);
}
