import { ShieldCheck, ShieldAlert } from "lucide-react";
import { getSession } from "@/lib/portal/session";
import MfaSetup from "./MfaSetup";
import { changePassword, disableMfa, signOutEverywhere } from "./actions";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3 text-[14px] text-white placeholder:text-white/55 outline-none transition-colors focus:border-[var(--accent)]/50";

export default async function SecurityPage({
  searchParams,
}: {
  searchParams: { ok?: string; error?: string; required?: string };
}) {
  const { supabase, profile } = await getSession();
  if (!profile) return null;

  const { data: factorData } = await supabase.auth.mfa.listFactors();
  const factors = factorData?.all ?? [];
  const verified = factors.filter((f) => f.status === "verified");
  const requiresMfa =
    (profile.role === "admin" || profile.role === "reviewer") && verified.length === 0;

  return (
    <div className="max-w-[760px]">
      <p className="font-display text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
        Account
      </p>
      <h1 className="headline mt-3 text-[clamp(1.8rem,4vw,2.8rem)] text-white">
        Security.
      </h1>
      <p className="mt-3 text-[14px] text-[#a8a8ad]">
        Two-factor authentication, password, and sessions for{" "}
        <span className="text-white">{profile.email}</span>.
      </p>

      {searchParams.required || requiresMfa ? (
        <p className="mt-6 rounded-xl border border-amber-300/25 bg-amber-300/[0.06] px-4 py-3 text-[13px] text-amber-100">
          Your role requires two-factor authentication. Set it up below to
          continue.
        </p>
      ) : null}
      {searchParams.ok ? (
        <p className="mt-6 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/[0.06] px-4 py-3 text-[13px] text-white/80">
          {searchParams.ok}
        </p>
      ) : null}
      {searchParams.error ? (
        <p role="alert" className="mt-6 rounded-xl border border-red-400/25 bg-red-400/[0.06] px-4 py-3 text-[13px] text-red-100">
          {searchParams.error}
        </p>
      ) : null}

      {/* Two-factor */}
      <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">
              Two-factor authentication
            </h2>
            <p className="mt-1 text-[13px] leading-[1.7] text-white/55">
              Required for Admins and Reviewers. Recommended for everyone.
            </p>
          </div>
          <span
            className={
              verified.length
                ? "inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/[0.06] px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]"
                : "inline-flex items-center gap-1.5 rounded-full border border-amber-300/25 bg-amber-300/[0.06] px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.12em] text-amber-200"
            }
          >
            {verified.length ? <ShieldCheck className="h-3.5 w-3.5" /> : <ShieldAlert className="h-3.5 w-3.5" />}
            {verified.length ? "Enabled" : "Off"}
          </span>
        </div>

        {factors.length ? (
          <ul className="mt-5 space-y-2.5">
            {factors.map((factor) => (
              <li
                key={factor.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0b0d10]/40 px-4 py-3"
              >
                <div>
                  <p className="text-[13px] text-white/80">
                    {factor.friendly_name ?? "Authenticator"}
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/55">
                    {factor.factor_type} Â· {factor.status}
                  </p>
                </div>
                <form action={disableMfa}>
                  <input type="hidden" name="factorId" value={factor.id} />
                  <button
                    type="submit"
                    className="rounded-full border border-white/15 px-3.5 py-1.5 font-display text-[10px] uppercase tracking-[0.1em] text-white/55 transition-colors hover:border-red-400/40 hover:text-red-200"
                  >
                    Remove
                  </button>
                </form>
              </li>
            ))}
          </ul>
        ) : null}

        {verified.length === 0 ? (
          <div className="mt-5">
            <MfaSetup />
          </div>
        ) : null}
      </section>

      {/* Password */}
      <section className="mt-5 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <h2 className="font-display text-lg font-semibold text-white">
          Change password
        </h2>
        <p className="mt-1 text-[13px] text-white/55">
          At least 12 characters. Your current password is required.
        </p>
        <form action={changePassword} className="mt-5 grid gap-4 sm:grid-cols-2">
          {verified.length === 0 ? (
            <label className="block sm:col-span-2">
              <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">
                Current password
              </span>
              <input type="password" name="current" required autoComplete="current-password" className={inputClass} />
            </label>
          ) : (
            <p className="text-[12px] leading-[1.7] text-white/55 sm:col-span-2">
              Two-factor is enabled, so your verified session authorizes this
              change. No current password needed.
            </p>
          )}
          <label className="block">
            <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">
              New password
            </span>
            <input type="password" name="next" required minLength={12} autoComplete="new-password" className={inputClass} />
          </label>
          <label className="block">
            <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">
              Confirm new password
            </span>
            <input type="password" name="confirm" required minLength={12} autoComplete="new-password" className={inputClass} />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" className="btn-primary !px-6 !py-3 !text-[13px]">
              Update password
            </button>
          </div>
        </form>
      </section>

      {/* Sessions */}
      <section className="mt-5 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <h2 className="font-display text-lg font-semibold text-white">Sessions</h2>
        <p className="mt-1 text-[13px] text-white/55">
          Sign out of the portal on every device, including this one.
        </p>
        <form action={signOutEverywhere} className="mt-5">
          <button type="submit" className="btn-outline !px-6 !py-3 !text-[13px]">
            Sign out everywhere
          </button>
        </form>
      </section>
    </div>
  );
}
