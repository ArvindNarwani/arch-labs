"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/portal/session";
import { createAdminClient } from "@/lib/supabase/admin";

const ROLES = ["admin", "reviewer", "team_member"] as const;

function fail(message: string): never {
  redirect(`/portal/users?error=${encodeURIComponent(message)}`);
}

async function requireAdmin() {
  const session = await getSession();
  if (!session.profile || session.profile.role !== "admin") fail("Not allowed.");
  return session;
}

async function activeAdminCount(): Promise<number> {
  const admin = createAdminClient();
  const { count } = await admin
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("role", "admin")
    .eq("status", "active");
  return count ?? 0;
}

export async function createTeamMember(formData: FormData) {
  await requireAdmin();

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const name = String(formData.get("name") ?? "").trim();
  const roleRaw = String(formData.get("role") ?? "team_member");
  const role = (ROLES as readonly string[]).includes(roleRaw) ? roleRaw : "team_member";
  const password = String(formData.get("password") ?? "");

  if (!email.includes("@")) fail("Enter a valid email.");
  if (password.length < 12) fail("Temporary password must be at least 12 characters.");

  const admin = createAdminClient();
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });

  if (error || !data.user) fail(error?.message ?? "Could not create the account.");

  const { error: profileError } = await admin.from("profiles").insert({
    id: data.user.id,
    email,
    name: name || email.split("@")[0],
    role,
    status: "active",
  });

  if (profileError) {
    await admin.auth.admin.deleteUser(data.user.id);
    fail(profileError.message);
  }

  revalidatePath("/portal/users");
  redirect("/portal/users?created=1");
}

export async function changeRole(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const role = String(formData.get("role") ?? "");
  if (!id || !(ROLES as readonly string[]).includes(role)) fail("Invalid role change.");

  const admin = createAdminClient();
  const { data: target } = await admin
    .from("profiles")
    .select("id,role,status")
    .eq("id", id)
    .maybeSingle();
  if (!target) fail("Person not found.");

  if (target.role === "admin" && role !== "admin" && target.status === "active") {
    if ((await activeAdminCount()) <= 1) fail("You cannot demote the last active admin.");
  }

  const { error } = await admin.from("profiles").update({ role }).eq("id", id);
  if (error) fail(error.message);

  revalidatePath("/portal/users");
  redirect("/portal/users?saved=1");
}

export async function setStatus(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !["active", "inactive"].includes(status)) fail("Invalid status change.");

  const admin = createAdminClient();
  const { data: target } = await admin
    .from("profiles")
    .select("id,role,status")
    .eq("id", id)
    .maybeSingle();
  if (!target) fail("Person not found.");

  if (
    status === "inactive" &&
    target.role === "admin" &&
    target.status === "active" &&
    (await activeAdminCount()) <= 1
  ) {
    fail("You cannot deactivate the last active admin.");
  }

  const { error } = await admin.from("profiles").update({ status }).eq("id", id);
  if (error) fail(error.message);

  // Block or restore sign-in at the auth layer too.
  await admin.auth.admin.updateUserById(id, {
    ban_duration: status === "active" ? "none" : "876000h",
  });

  revalidatePath("/portal/users");
  redirect("/portal/users?saved=1");
}
