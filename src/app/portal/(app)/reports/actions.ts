"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { can } from "@/lib/portal/domain";
import { getSession } from "@/lib/portal/session";
import { createAdminClient } from "@/lib/supabase/admin";

const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "application/pdf",
  "text/csv",
  "text/plain",
  "text/markdown",
  "application/json",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png",
  "image/jpeg",
]);

const REPORT_TYPES = ["development", "seo", "annotation"] as const;

function fail(message: string): never {
  redirect(`/portal/reports?error=${encodeURIComponent(message)}`);
}

export async function uploadReport(formData: FormData) {
  const { profile } = await getSession();
  if (!profile || !can(profile.role, "reports.upload")) fail("Not allowed.");

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) fail("Choose a file first.");
  if (file.size > MAX_BYTES) fail("File must be 10 MB or smaller.");
  if (!ALLOWED_TYPES.has(file.type)) fail("Unsupported file type.");

  const typeRaw = String(formData.get("type") ?? "development");
  const type = (REPORT_TYPES as readonly string[]).includes(typeRaw)
    ? (typeRaw as (typeof REPORT_TYPES)[number])
    : "development";
  const title = String(formData.get("title") ?? "").trim() || file.name;
  const periodStart = String(formData.get("period_start") ?? "").trim() || null;
  const periodEnd = String(formData.get("period_end") ?? "").trim() || null;

  const admin = createAdminClient();
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-80);
  const path = `${new Date().getFullYear()}/${crypto.randomUUID()}-${safeName}`;

  const bytes = Buffer.from(await file.arrayBuffer());
  const { error: uploadError } = await admin.storage
    .from("reports")
    .upload(path, bytes, { contentType: file.type, upsert: false });

  if (uploadError) fail(uploadError.message);

  const { error } = await admin.from("reports").insert({
    title,
    type,
    period_start: periodStart,
    period_end: periodEnd,
    file_path: path,
    uploaded_by: profile.id,
    status: "submitted",
  });

  if (error) {
    await admin.storage.from("reports").remove([path]);
    fail(error.message);
  }

  revalidatePath("/portal/reports");
  redirect("/portal/reports?uploaded=1");
}

export async function downloadReport(formData: FormData) {
  const { supabase } = await getSession();
  const id = String(formData.get("id") ?? "");
  if (!id) fail("Report not found.");

  // RLS decides whether this person may see the row at all.
  const { data: report } = await supabase
    .from("reports")
    .select("file_path,title")
    .eq("id", id)
    .maybeSingle();

  if (!report) fail("Report not found.");

  const admin = createAdminClient();
  const { data, error } = await admin.storage
    .from("reports")
    .createSignedUrl(report.file_path, 300, { download: report.title });

  if (error || !data) fail(error?.message ?? "Could not create a download link.");

  redirect(data.signedUrl);
}

export async function reviewReport(formData: FormData) {
  const { supabase, profile } = await getSession();
  if (!profile || !can(profile.role, "reports.review")) fail("Not allowed.");

  const id = String(formData.get("id") ?? "");
  const decision = String(formData.get("decision") ?? "");
  if (!id || !["approved", "rejected"].includes(decision)) fail("Invalid review.");

  const { error } = await supabase
    .from("reports")
    .update({
      status: decision,
      reviewer_id: profile.id,
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) fail(error.message);

  revalidatePath("/portal/reports");
  redirect("/portal/reports?saved=1");
}
