"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const nextRaw = String(formData.get("next") ?? "/portal");
  const next = nextRaw.startsWith("/portal") ? nextRaw : "/portal";

  if (!email || !password) {
    redirect(
      `/portal/login?error=${encodeURIComponent("Email and password are required.")}&next=${encodeURIComponent(next)}`,
    );
  }

  const supabase = createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect(
      `/portal/login?error=${encodeURIComponent("Invalid email or password.")}&next=${encodeURIComponent(next)}`,
    );
  }

  redirect(next);
}

export async function signOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect("/portal/login");
}
