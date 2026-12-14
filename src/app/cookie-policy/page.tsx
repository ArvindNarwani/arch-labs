import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { brand } from "@/lib/data";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Cookie Policy for Arch Labs (arch-labs.studio) â€” what cookies and similar technologies the site uses and how to control them.",
  alternates: { canonical: "/cookie-policy" },
};

const rows = [
  {
    name: "Essential",
    purpose: "Keep the site working and secure during a visit.",
    examples: "Hosting and security cookies set by the platform.",
    canDisable: "No",
  },
  {
    name: "Analytics",
    purpose: "Understand which pages are used so we can improve them. Loaded only with your consent.",
    examples: "Google Analytics (GA4), if enabled.",
    canDisable: "Yes",
  },
  {
    name: "Preferences",
    purpose: "Remember choices such as your cookie decision.",
    examples: "Consent choice stored locally.",
    canDisable: "Yes",
  },
  {
    name: "Third-party embeds",
    purpose: "Play content or open tools hosted elsewhere.",
    examples: "Booking calendar (Cal.com) when you open it.",
    canDisable: "Yes",
  },
];

export default function CookiePolicyPage() {
  return (
    <main className="min-h-screen bg-[#07080a]">
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell max-w-[900px]">
          <Breadcrumbs items={[{ label: "Cookie Policy" }]} />
          <p className="label mb-6">Legal</p>
          <h1 className="headline text-[clamp(2.2rem,6vw,4rem)] text-white">
            Cookie Policy
          </h1>
          <p className="mt-5 text-[15px] text-white/55">
            Last updated: December 12, 2026
          </p>

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-7 sm:p-10">
            <p className="text-[15px] leading-[1.9] text-[#b8b8bd]">
              This page explains how{" "}
              <span className="text-white">{brand.name}</span> uses cookies and
              similar technologies on{" "}
              <span className="text-white">arch-labs.studio</span>. Questions?
              Email{" "}
              <a
                className="text-[var(--accent)] underline"
                href={`mailto:${brand.email}`}
              >
                {brand.email}
              </a>
              .
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-white">
              What cookies are
            </h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">
              Cookies are small text files stored by your browser. They help a
              site work, remember choices, or measure usage. Similar
              technologies include local storage and pixels.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-white">
              What we use
            </h2>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
                <thead>
                  <tr className="border-b border-white/10 text-white/55">
                    <th className="py-3 pr-4 font-display font-semibold uppercase tracking-[0.14em]">
                      Category
                    </th>
                    <th className="py-3 pr-4 font-display font-semibold uppercase tracking-[0.14em]">
                      Purpose
                    </th>
                    <th className="py-3 pr-4 font-display font-semibold uppercase tracking-[0.14em]">
                      Examples
                    </th>
                    <th className="py-3 font-display font-semibold uppercase tracking-[0.14em]">
                      Can you disable it?
                    </th>
                  </tr>
                </thead>
                <tbody className="text-[#b8b8bd]">
                  {rows.map((r) => (
                    <tr key={r.name} className="border-b border-white/5 align-top">
                      <td className="py-4 pr-4 text-white">{r.name}</td>
                      <td className="py-4 pr-4">{r.purpose}</td>
                      <td className="py-4 pr-4">{r.examples}</td>
                      <td className="py-4">{r.canDisable}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="mt-10 font-display text-xl font-semibold text-white">
              Managing cookies
            </h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">
              You can accept or reject non-essential cookies from the consent
              banner, and change your choice later by clearing this site&apos;s
              data. You can also block or delete cookies in your browser
              settings. Blocking essential cookies may affect how the site
              works.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-white">
              Analytics
            </h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">
              If analytics are enabled, they load only after consent and are
              used in aggregate to understand which pages help visitors. We do
              not sell personal information.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-white">
              More information
            </h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">
              See our{" "}
              <Link className="text-[var(--accent)] underline" href="/privacy">
                Privacy Policy
              </Link>{" "}
              for how we handle personal information, or contact{" "}
              <a
                className="text-[var(--accent)] underline"
                href={`mailto:${brand.email}`}
              >
                {brand.email}
              </a>
              .
            </p>

            <div className="mt-12 border-t border-white/10 pt-6">
              <Link
                href="/"
                className="font-display text-sm text-[var(--accent)] hover:underline"
              >
                â† Back to home
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
