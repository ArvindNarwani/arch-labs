import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { challengeMfa } from "./actions";

export const dynamic = "force-dynamic";

export default async function MfaPage({
  searchParams,
}: {
  searchParams: { error?: string; next?: string };
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/portal/login");

  const next = searchParams.next?.startsWith("/portal") ? searchParams.next : "/portal";

  const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal?.currentLevel === "aal2") redirect(next);

  const { data: factors } = await supabase.auth.mfa.listFactors();
  const factor = factors?.totp?.find((f) => f.status === "verified");
  if (!factor) redirect("/portal/security");

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#07080a] px-5 py-16">
      <div className="w-full max-w-[420px]">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/[0.07] text-[var(--accent)]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h1 className="mt-6 font-display text-2xl font-semibold text-white">
            Two-factor check
          </h1>
          <p className="mt-2 text-[14px] leading-[1.7] text-[#a8a8ad]">
            Enter the 6-digit code from your authenticator app to continue as{" "}
            <span className="text-white">{user.email}</span>.
          </p>

          {searchParams.error ? (
            <p role="alert" className="mt-5 rounded-xl border border-red-400/25 bg-red-400/[0.06] px-4 py-3 text-[13px] text-red-100">
              {searchParams.error}
            </p>
          ) : null}

          <form action={challengeMfa} className="mt-6 space-y-4">
            <input type="hidden" name="factorId" value={factor.id} />
            <input type="hidden" name="next" value={next} />
            <label className="block">
              <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">
                Authentication code
              </span>
              <input
                name="code"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                maxLength={6}
                required
                autoFocus
                placeholder="000000"
                className="w-full rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3.5 font-mono text-[18px] tracking-[0.35em] text-white placeholder:text-white/55 outline-none transition-colors focus:border-[var(--accent)]/50"
              />
            </label>
            <button type="submit" className="btn-primary w-full justify-center">
              Verify
            </button>
          </form>

          <Link
            href="/portal/login"
            className="mt-5 inline-block font-display text-[11px] uppercase tracking-[0.14em] text-white/55 hover:text-white"
          >
            ← Back to sign in
          </Link>
        </div>
      </div>
    </main>
  );
}
