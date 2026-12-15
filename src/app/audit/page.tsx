import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Gauge, Search, ShieldCheck, Smartphone, Target } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import AuditForm from "@/components/AuditForm";

export const metadata: Metadata = {
  title: "Free Website & SEO Check",
  description:
    "Send your URL and get a free, prioritized review of speed, mobile usability, search visibility, conversion path, and trust. No obligation.",
  alternates: { canonical: "/audit" },
  openGraph: {
    title: "Free Website & SEO Check | Arch Labs",
    description:
      "A prioritized list of what to fix first on your site, free, within 24 hours.",
    url: "https://arch-labs.studio/audit",
  },
};

const checks = [
  {
    Icon: Gauge,
    title: "Speed & Core Web Vitals",
    text: "How fast it feels on a real phone, and what is slowing it down.",
  },
  {
    Icon: Smartphone,
    title: "Mobile usability",
    text: "Layout, tap targets, and whether the page works one-handed.",
  },
  {
    Icon: Search,
    title: "Search visibility",
    text: "Titles, headings, indexing, and the technical basics Google checks.",
  },
  {
    Icon: Target,
    title: "Conversion path",
    text: "Whether a visitor can inquire, buy, or book without friction.",
  },
  {
    Icon: ShieldCheck,
    title: "Trust & content",
    text: "The proof and clarity that decide whether someone contacts you.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Free Website & SEO Check",
  url: "https://arch-labs.studio/audit",
  description:
    "A free, prioritized review of a website's speed, mobile usability, search visibility, conversion path, and trust.",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://arch-labs.studio" },
      { "@type": "ListItem", position: 2, name: "Free site check", item: "https://arch-labs.studio/audit" },
    ],
  },
};

export default function AuditPage() {
  return (
    <main className="min-h-screen bg-[#07080a]">
      <JsonLd data={schema} />
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          <Breadcrumbs items={[{ label: "Free site check" }]} />
          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-start">
            <div>
              <p className="label mb-6">Free resource</p>
              <h1 className="headline text-[clamp(2.4rem,6vw,5rem)] text-white">
                Free website
                <br />
                <span className="text-white/55">&amp; SEO check.</span>
              </h1>
              <p className="body-lg mt-6 max-w-[560px]">
                Send your URL. We&apos;ll review five things that quietly cost
                inquiries and send back a short, prioritized list. No
                obligation, no sales call unless you want one.
              </p>

              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                {checks.map(({ Icon, title, text }) => (
                  <div key={title} className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                    <Icon className="h-5 w-5 text-[var(--accent)]" />
                    <h2 className="mt-3 font-display text-[14px] font-semibold text-white">
                      {title}
                    </h2>
                    <p className="mt-1.5 text-[12px] leading-[1.7] text-[#a8a8ad]">{text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <p className="font-display text-[10px] uppercase tracking-[0.22em] text-white/40">
                  What you get
                </p>
                <ul className="mt-4 space-y-2.5 text-[13px] leading-[1.75] text-[#b8b8bd]">
                  <li>• The top issues, ranked by impact and effort.</li>
                  <li>• Plain-language fixes, not a 60-page tool dump.</li>
                  <li>• A clear “do this first” recommendation.</li>
                  <li>• Silence afterwards if you don&apos;t reply. No sequence.</li>
                </ul>
              </div>

              <p className="mt-6 text-[13px] text-white/45">
                Prefer a full brief?{" "}
                <Link href="/get-a-quote" className="text-[var(--accent)] hover:underline">
                  Get a quote <ArrowUpRight className="inline h-3.5 w-3.5" />
                </Link>
              </p>
            </div>

            <div className="lg:sticky lg:top-24">
              <AuditForm />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
