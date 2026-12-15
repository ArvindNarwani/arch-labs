"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/portal/session";
import { CHANNELS, LEAD_STATUSES, SEGMENTS } from "@/lib/portal/leads";

function fail(message: string): never {
  redirect(`/portal/leads?error=${encodeURIComponent(message)}`);
}

function opt(value: FormDataEntryValue | null): string | null {
  const text = String(value ?? "").trim();
  return text ? text.slice(0, 2000) : null;
}

function pick(value: FormDataEntryValue | null, allowed: readonly string[]): string | null {
  const text = String(value ?? "");
  return allowed.includes(text) ? text : null;
}

async function staffSession() {
  const session = await getSession();
  const profile = session.profile;
  if (!profile || !["admin", "reviewer"].includes(profile.role)) {
    fail("Not allowed.");
  }
  return { supabase: session.supabase, profile };
}

export async function createLead(formData: FormData) {
  const { supabase, profile } = await staffSession();

  const company = String(formData.get("company") ?? "").trim();
  if (company.length < 2) fail("Company is required.");

  const { error } = await supabase.from("leads").insert({
    company: company.slice(0, 160),
    contact_name: opt(formData.get("contact_name")),
    role: opt(formData.get("role")),
    email: opt(formData.get("email")),
    phone: opt(formData.get("phone")),
    linkedin: opt(formData.get("linkedin")),
    website: opt(formData.get("website")),
    segment: pick(formData.get("segment"), SEGMENTS),
    channel: pick(formData.get("channel"), CHANNELS),
    offer: opt(formData.get("offer")),
    next_step: opt(formData.get("next_step")),
    next_step_at: opt(formData.get("next_step_at")),
    notes: opt(formData.get("notes")),
    owner_id: profile.id,
  });

  if (error) fail(error.message);
  revalidatePath("/portal/leads");
  redirect("/portal/leads?created=1");
}

export async function updateLead(formData: FormData) {
  const { supabase } = await staffSession();

  const id = String(formData.get("id") ?? "");
  const status = pick(formData.get("status"), LEAD_STATUSES);
  if (!id || !status) fail("Invalid update.");

  const { error } = await supabase
    .from("leads")
    .update({
      status,
      next_step: opt(formData.get("next_step")),
      next_step_at: opt(formData.get("next_step_at")),
      notes: opt(formData.get("notes")),
    })
    .eq("id", id);

  if (error) fail(error.message);
  revalidatePath("/portal/leads");
  redirect("/portal/leads?saved=1");
}

export async function deleteLead(formData: FormData) {
  const { supabase, profile } = await staffSession();
  if (profile.role !== "admin") fail("Only an admin can delete a lead.");

  const id = String(formData.get("id") ?? "");
  if (!id) fail("Lead not found.");

  const { error } = await supabase.from("leads").delete().eq("id", id);
  if (error) fail(error.message);
  revalidatePath("/portal/leads");
  redirect("/portal/leads?deleted=1");
}
