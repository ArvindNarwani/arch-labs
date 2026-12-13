"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { can } from "@/lib/portal/domain";
import { getSession } from "@/lib/portal/session";

const STATUSES = ["new", "qualified", "won", "lost", "spam"] as const;

export async function updateInquiry(formData: FormData) {
  const { supabase, profile } = await getSession();
  if (!profile || !can(profile.role, "inquiries.view")) {
    redirect("/portal/inquiries?error=Not%20allowed");
  }

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "new");
  const notes = String(formData.get("notes") ?? "").trim();

  if (!id || !(STATUSES as readonly string[]).includes(status)) {
    redirect("/portal/inquiries?error=Invalid%20update");
  }

  const { error } = await supabase
    .from("inquiries")
    .update({ status, notes })
    .eq("id", id);

  revalidatePath("/portal/inquiries");
  redirect(
    error
      ? `/portal/inquiries?error=${encodeURIComponent(error.message)}`
      : "/portal/inquiries?saved=1",
  );
}
