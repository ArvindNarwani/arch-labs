"use client";

import { useFormState } from "react-dom";
import { enrollMfa, verifyMfa, type EnrollState, type VerifyState } from "./actions";

export default function MfaSetup() {
  const [enroll, enrollAction] = useFormState<EnrollState, FormData>(enrollMfa, {});
  const [verify, verifyAction] = useFormState<VerifyState, FormData>(verifyMfa, {});

  return (
    <div>
      {!enroll.factorId ? (
        <form action={enrollAction}>
          <button
            type="submit"
            className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/[0.06] px-5 py-2.5 font-display text-[12px] text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[#0a0a0a]"
          >
            Set up authenticator app
          </button>
        </form>
      ) : (
        <div className="mt-2">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            {enroll.qr ? (
              // Supabase returns an SVG data URI for the QR code.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={enroll.qr}
                alt="Two-factor authentication QR code"
                className="h-[148px] w-[148px] shrink-0 rounded-lg bg-white p-2"
              />
            ) : null}
            <div className="min-w-0">
              <p className="text-[13px] leading-[1.75] text-white/55">
                Scan the code with your authenticator app, or enter this key
                manually:
              </p>
              <code
                data-testid="mfa-secret"
                className="mt-2 block break-all rounded-lg border border-white/10 bg-[#0f1115] px-3 py-2 font-mono text-[12px] tracking-wider text-[var(--accent)]"
              >
                {enroll.secret}
              </code>
              <form action={verifyAction} className="mt-4 flex flex-wrap items-end gap-3">
                <input type="hidden" name="factorId" value={enroll.factorId} />
                <label className="block">
                  <span className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.14em] text-white/40">
                    6-digit code
                  </span>
                  <input
                    name="code"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    required
                    placeholder="000000"
                    className="w-[140px] rounded-lg border border-white/10 bg-[#0f1115] px-3 py-2 font-mono text-[15px] tracking-[0.2em] text-white placeholder:text-white/20 outline-none focus:border-[var(--accent)]/50"
                  />
                </label>
                <button
                  type="submit"
                  className="rounded-full bg-[var(--accent)] px-5 py-2.5 font-display text-[12px] font-semibold text-[#0a0a0a]"
                >
                  Verify &amp; enable
                </button>
              </form>
              {verify.error ? (
                <p role="alert" className="mt-2 text-[12px] text-red-300">
                  {verify.error}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      )}

      {enroll.error ? (
        <p role="alert" className="mt-3 text-[12px] text-red-300">
          {enroll.error}
        </p>
      ) : null}
    </div>
  );
}
