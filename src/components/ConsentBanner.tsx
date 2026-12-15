"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const CONSENT_KEY = "arch-consent";
export type ConsentChoice = "accepted" | "rejected";

export default function ConsentBanner() {
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [ready, setReady] = useState(false);
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const pathname = usePathname();

  useEffect(() => {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    if (stored === "accepted" || stored === "rejected") setChoice(stored);
    setReady(true);
  }, []);

  const decide = (value: ConsentChoice) => {
    window.localStorage.setItem(CONSENT_KEY, value);
    setChoice(value);
  };

  // The private portal has no analytics, so the banner would only get in the way.
  if (!gaId || pathname?.startsWith("/portal")) return null;

  return (
    <>
      {choice === "accepted" ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}

      {ready && choice === null ? (
        <div
          role="dialog"
          aria-label="Cookie consent"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 z-[60] mx-auto max-w-3xl rounded-2xl border border-white/15 bg-[#0d0f13]/95 p-4 shadow-2xl backdrop-blur-xl sm:p-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] leading-[1.7] text-white/65 sm:text-[13px] sm:leading-[1.75]">
              We use essential cookies to run the site, and analytics cookies
              only if you agree. See our{" "}
              <Link href="/cookie-policy" className="text-[var(--accent)] underline">
                Cookie Policy
              </Link>
              .
            </p>
            <div className="flex shrink-0 gap-2.5">
              <button
                type="button"
                onClick={() => decide("rejected")}
                className="rounded-full border border-white/20 px-4 py-2 font-display text-[11px] text-white/75 transition-colors hover:border-white/40 hover:text-white sm:px-5 sm:py-2.5 sm:text-[12px]"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => decide("accepted")}
                className="rounded-full bg-[var(--accent)] px-4 py-2 font-display text-[11px] font-semibold text-[#0a0a0a] transition-transform hover:-translate-y-0.5 sm:px-5 sm:py-2.5 sm:text-[12px]"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
