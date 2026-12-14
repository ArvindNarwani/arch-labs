"use server";

import { redirect } from "next/navigation";
import { getSession } from "@/lib/portal/session";

function fail(message: string): never {
  redirect(`/portal/security?error=${encodeURIComponent(message)}`);
}

export async function changePassword(formData: FormData) {
  const { supabase, user } = await getSession();
  if (!user?.email) fail("You are not signed in.");

  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("next") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (next.length < 12) fail("New password must be at least 12 characters.");
  if (next !== confirm) fail("New passwords do not match.");
  if (next === current) fail("Choose a password different from the current one.");

  const { data: factors } = await supabase.auth.mfa.listFactors();
  const hasVerifiedFactor = (factors?.all ?? []).some((f) => f.status === "verified");

  // Re-authenticating with the password would drop an MFA session back to
  // AAL1, and Supabase requires AAL2 to change a password when MFA is on.
  // With a verified factor, the AAL2 session is the stronger proof.
  if (!hasVerifiedFactor) {
    const { error: reauthError } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: current,
    });
    if (reauthError) fail("Current password is incorrect.");
  }

  const { error } = await supabase.auth.updateUser({ password: next });
  if (error) fail(error.message);

  redirect("/portal/security?ok=Password%20updated.");
}

export type EnrollState = {
  error?: string;
  factorId?: string;
  qr?: string;
  secret?: string;
};

export async function enrollMfa(
  prev: EnrollState,
  formData: FormData,
): Promise<EnrollState> {
  const { supabase } = await getSession();

  // Already enrolled in this render: keep the QR visible.
  if (prev.factorId) return prev;

  const label = String(formData.get("friendlyName") ?? "").trim();

  const { data, error } = await supabase.auth.mfa.enroll({
    factorType: "totp",
    friendlyName: label || `Authenticator ${new Date().toISOString().slice(0, 10)}`,
  });

  if (error || !data) {
    return { error: error?.message ?? "Could not start 2FA setup." };
  }

  return {
    factorId: data.id,
    qr: data.totp.qr_code,
    secret: data.totp.secret,
  };
}

export type VerifyState = { error?: string };

export async function verifyMfa(
  prev: VerifyState,
  formData: FormData,
): Promise<VerifyState> {
  const { supabase } = await getSession();
  const factorId = String(formData.get("factorId") ?? "");
  const code = String(formData.get("code") ?? "").replace(/\s/g, "");

  if (!factorId || !/^\d{6}$/.test(code)) {
    return { ...prev, error: "Enter the 6-digit code from your authenticator." };
  }

  const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({
    factorId,
  });
  if (challengeError || !challenge) {
    return { ...prev, error: challengeError?.message ?? "Could not start verification." };
  }

  const { error } = await supabase.auth.mfa.verify({
    factorId,
    challengeId: challenge.id,
    code,
  });
  if (error) return { ...prev, error: "That code did not work. Try the next one." };

  redirect("/portal/security?ok=Two-factor%20authentication%20enabled.");
}

export async function disableMfa(formData: FormData) {
  const { supabase } = await getSession();
  const factorId = String(formData.get("factorId") ?? "");
  if (!factorId) fail("Factor not found.");

  const { error } = await supabase.auth.mfa.unenroll({ factorId });
  if (error) fail(error.message);

  redirect("/portal/security?ok=Two-factor%20disabled.");
}

export async function signOutEverywhere() {
  const { supabase } = await getSession();
  await supabase.auth.signOut({ scope: "global" });
  redirect("/portal/login");
}
