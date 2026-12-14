"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function challengeMfa(formData: FormData) {
  const supabase = createClient();
  const factorId = String(formData.get("factorId") ?? "");
  const code = String(formData.get("code") ?? "").replace(/\s/g, "");
  const nextRaw = String(formData.get("next") ?? "/portal");
  const next = nextRaw.startsWith("/portal") ? nextRaw : "/portal";

  if (!factorId || !/^\d{6}$/.test(code)) {
    redirect(`/portal/mfa?error=${encodeURIComponent("Enter the 6-digit code.")}&next=${encodeURIComponent(next)}`);
  }

  const { data: challenge, error } = await supabase.auth.mfa.challenge({ factorId });
  if (error || !challenge) {
    redirect(`/portal/mfa?error=${encodeURIComponent(error?.message ?? "Could not start the challenge.")}&next=${encodeURIComponent(next)}`);
  }

  const { error: verifyError } = await supabase.auth.mfa.verify({
    factorId,
    challengeId: challenge.id,
    code,
  });

  if (verifyError) {
    redirect(`/portal/mfa?error=${encodeURIComponent("That code did not work. Try the next one.")}&next=${encodeURIComponent(next)}`);
  }

  redirect(next);
}
