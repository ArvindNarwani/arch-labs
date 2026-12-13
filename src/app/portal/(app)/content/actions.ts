"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSession } from "@/lib/portal/session";
import { can, findTransition, type TransitionAction } from "@/lib/portal/domain";

const TYPES = [
  "service",
  "solution",
  "case_study",
  "blog_post",
  "team_member",
  "testimonial",
  "faq",
  "static_page",
] as const;

type ContentType = (typeof TYPES)[number];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function fail(path: string, message: string): never {
  redirect(`${path}?error=${encodeURIComponent(message)}`);
}

async function nextVersionNumber(
  supabase: SupabaseClient,
  contentItemId: string,
): Promise<number> {
  const { data } = await supabase
    .from("content_versions")
    .select("version_number")
    .eq("content_item_id", contentItemId)
    .order("version_number", { ascending: false })
    .limit(1)
    .maybeSingle();
  return (data?.version_number ?? 0) + 1;
}

export async function createItem(formData: FormData) {
  const { supabase, profile } = await getSession();
  if (!profile || !can(profile.role, "content.create")) fail("/portal/content/new", "Not allowed.");

  const typeRaw = String(formData.get("type") ?? "blog_post");
  const type = (TYPES as readonly string[]).includes(typeRaw) ? (typeRaw as ContentType) : "blog_post";
  const title = String(formData.get("title") ?? "").trim();
  const slug = slugify(String(formData.get("slug") || title));

  if (title.length < 2) fail("/portal/content/new", "Title is required.");
  if (!slug) fail("/portal/content/new", "Slug is required.");

  const { data, error } = await supabase
    .from("content_items")
    .insert({
      type,
      title,
      slug,
      status: "draft",
      created_by: profile.id,
      updated_by: profile.id,
    })
    .select("id")
    .single();

  if (error || !data) {
    fail("/portal/content/new", error?.message ?? "Could not create the item.");
  }

  revalidatePath("/portal/content");
  redirect(`/portal/content/${data.id}`);
}

export async function saveItem(formData: FormData) {
  const { supabase, profile } = await getSession();
  const id = String(formData.get("id") ?? "");
  if (!profile || !id) fail("/portal/content", "Not allowed.");

  const { data: item } = await supabase
    .from("content_items")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!item) fail("/portal/content", "Item not found.");
  if (item.status === "in_review" || item.status === "approved" || item.status === "published") {
    fail(`/portal/content/${id}`, "This item is locked while it is in review, approved, or published. Request changes or unpublish first.");
  }

  const title = String(formData.get("title") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? item.slug));
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const bodyText = String(formData.get("body") ?? "");
  const seoTitle = String(formData.get("seo_title") ?? "").trim();
  const seoDescription = String(formData.get("seo_description") ?? "").trim();
  const changeNote = String(formData.get("change_note") ?? "").trim();

  if (title.length < 2) fail(`/portal/content/${id}`, "Title is required.");
  if (!slug) fail(`/portal/content/${id}`, "Slug is required.");

  const patch = {
    title,
    slug,
    excerpt,
    body: { text: bodyText },
    seo_title: seoTitle,
    seo_description: seoDescription,
    updated_by: profile.id,
  };

  const { error } = await supabase.from("content_items").update(patch).eq("id", id);
  if (error) fail(`/portal/content/${id}`, error.message);

  const version = await nextVersionNumber(supabase, id);
  await supabase.from("content_versions").insert({
    content_item_id: id,
    version_number: version,
    snapshot: { ...item, ...patch },
    author_id: profile.id,
    change_note: changeNote || null,
  });

  revalidatePath("/portal/content");
  revalidatePath(`/portal/content/${id}`);
  redirect(`/portal/content/${id}?saved=${version}`);
}

export async function transitionItem(formData: FormData) {
  const { supabase, profile } = await getSession();
  const id = String(formData.get("id") ?? "");
  const action = String(formData.get("action") ?? "") as TransitionAction;
  if (!profile || !id) fail("/portal/content", "Not allowed.");

  const { data: item } = await supabase
    .from("content_items")
    .select("id,status")
    .eq("id", id)
    .maybeSingle();

  if (!item) fail("/portal/content", "Item not found.");

  const rule = findTransition(item.status, action);
  if (!rule || !rule.roles.includes(profile.role)) {
    fail(`/portal/content/${id}`, "That action is not allowed for your role or the current status.");
  }

  const patch: Record<string, unknown> = {
    status: rule.to,
    updated_by: profile.id,
  };
  if (rule.to === "published") patch.published_at = new Date().toISOString();
  if (item.status === "published" && rule.to !== "published") patch.published_at = null;

  const { error } = await supabase.from("content_items").update(patch).eq("id", id);
  if (error) fail(`/portal/content/${id}`, error.message);

  if (item.status === "published" || rule.to === "published") {
    revalidatePath("/", "layout");
  }

  revalidatePath("/portal/content");
  revalidatePath(`/portal/content/${id}`);
  redirect(`/portal/content/${id}?status=${rule.to}`);
}

export async function restoreVersion(formData: FormData) {
  const { supabase, profile } = await getSession();
  const id = String(formData.get("id") ?? "");
  const versionId = String(formData.get("version_id") ?? "");
  if (!profile || !id || !versionId) fail("/portal/content", "Not allowed.");

  const { data: version } = await supabase
    .from("content_versions")
    .select("snapshot,version_number")
    .eq("id", versionId)
    .eq("content_item_id", id)
    .maybeSingle();

  if (!version) fail(`/portal/content/${id}/history`, "Version not found.");

  const { data: current } = await supabase
    .from("content_items")
    .select("status")
    .eq("id", id)
    .maybeSingle();

  if (!current || ["in_review", "approved", "published"].includes(current.status)) {
    fail(`/portal/content/${id}/history`, "This item is locked. Request changes or unpublish before restoring.");
  }

  const snapshot = version.snapshot as Record<string, unknown>;
  const patch = {
    title: snapshot.title,
    slug: snapshot.slug,
    excerpt: snapshot.excerpt,
    body: snapshot.body,
    seo_title: snapshot.seo_title,
    seo_description: snapshot.seo_description,
    updated_by: profile.id,
  };

  const { error } = await supabase.from("content_items").update(patch).eq("id", id);
  if (error) fail(`/portal/content/${id}/history`, error.message);

  const next = await nextVersionNumber(supabase, id);
  await supabase.from("content_versions").insert({
    content_item_id: id,
    version_number: next,
    snapshot: { ...snapshot, ...patch },
    author_id: profile.id,
    change_note: `Restored from version ${version.version_number}`,
  });

  revalidatePath(`/portal/content/${id}`);
  redirect(`/portal/content/${id}?restored=${next}`);
}
