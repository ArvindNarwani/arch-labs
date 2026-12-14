import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { signIn } from "../actions";
import { isSupabaseConfigured } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function LoginPage({
  searchParams,
}: {
  searchParams: { error?: string; next?: string };
}) {
  const configured = isSupabaseConfigured();
  const next = searchParams.next?.startsWith("/portal") ? searchParams.next : "/portal";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#07080a] px-5 py-16">
      <div className="w-full max-w-[420px]">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 font-display text-[12px] uppercase tracking-[0.2em] text-white/55 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> arch-labs.studio
        </Link>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/[0.07] text-[var(--accent)]">
            <LockKeyhole className="h-5 w-5" />
          </div>
          <h1 className="mt-6 font-display text-2xl font-semibold text-white">
            Team portal
          </h1>
          <p className="mt-2 text-[14px] leading-[1.7] text-[#a8a8ad]">
            Invite-only access for the Arch Labs team.
          </p>

          {!configured ? (
            <p className="mt-6 rounded-xl border border-amber-300/25 bg-amber-300/[0.06] px-4 py-3 text-[13px] leading-[1.7] text-amber-100">
              The portal is not configured yet. Add the Supabase environment
              variables and try again.
            </p>
          ) : null}

          {searchParams.error ? (
            <p
              role="alert"
              className="mt-6 rounded-xl border border-red-400/25 bg-red-400/[0.06] px-4 py-3 text-[13px] text-red-100"
            >
              {searchParams.error}
            </p>
          ) : null}

          <form action={signIn} className="mt-6 space-y-4">
            <input type="hidden" name="next" value={next} />
            <label className="block">
              <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">
                Email
              </span>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                className="w-full rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3.5 text-[15px] text-white outline-none transition-colors placeholder:text-white/55 focus:border-[var(--accent)]/50"
                placeholder="you@arch-labs.studio"
              />
            </label>
            <label className="block">
              <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">
                Password
              </span>
              <input
                type="password"
                name="password"
                required
                autoComplete="current-password"
                className="w-full rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3.5 text-[15px] text-white outline-none transition-colors placeholder:text-white/55 focus:border-[var(--accent)]/50"
                placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
              />
            </label>
            <button
              type="submit"
              disabled={!configured}
              className="btn-primary w-full justify-center disabled:opacity-50"
            >
              Sign in
            </button>
          </form>

          <p className="mt-6 text-[12px] leading-[1.7] text-white/55">
            No account? Ask an admin to invite you. Password resets are handled
            by your portal admin.
          </p>
        </div>
      </div>
    </main>
  );
}
