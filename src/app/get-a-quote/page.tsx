import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Calendar, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import InquiryForm from "@/components/InquiryForm";
import { brand } from "@/lib/data";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Tell Arch Labs about your project and get a clear scope, timeline, and quote. Web development, SEO, and data annotation. Reply within 24 hours.",
  alternates: { canonical: "/get-a-quote" },
  openGraph: {
    title: "Get a Quote | Arch Labs",
    description:
      "Share your project details and get a clear scope, timeline, and quote within 24 hours.",
    url: "https://arch-labs.studio/get-a-quote",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Get a Quote",
  url: "https://arch-labs.studio/get-a-quote",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://arch-labs.studio" },
      { "@type": "ListItem", position: 2, name: "Get a Quote", item: "https://arch-labs.studio/get-a-quote" },
    ],
  },
};

const nextSteps = [
  "We read your brief and check fit.",
  "You get a reply within 24 hours with questions or a call link.",
  "We agree scope, timeline, and cost in writing.",
  "Work starts with Discover.",
];

export default function GetAQuotePage({
  searchParams,
}: {
  searchParams: { service?: string };
}) {
  const defaultService = searchParams.service;

  return (
    <main className="min-h-screen bg-[#07080a]">
      <JsonLd data={schema} />
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          <Breadcrumbs items={[{ label: "Get a Quote" }]} />
          <p className="label mb-6">Start a project</p>
          <h1 className="headline max-w-[900px] text-[clamp(2.4rem,6vw,5rem)] text-white">
            Tell us what
            <br />
            <span className="text-white/35">you&apos;re building.</span>
          </h1>
          <p className="body-lg mt-6 max-w-[700px]">
            The more context you share, the more useful our first reply will be.
            Every inquiry gets a human answer within 24 hours.
          </p>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <InquiryForm defaultService={defaultService} />

            <div className="space-y-5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-7">
                <p className="font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
                  What happens next
                </p>
                <ol className="mt-5 space-y-4">
                  {nextSteps.map((step, index) => (
                    <li key={step} className="flex gap-3 text-[14px] leading-[1.75] text-[#b8b8bd]">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--accent)]/25 font-display text-[11px] text-[var(--accent)]">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-7">
                <p className="font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
                  Prefer a direct line?
                </p>
                <div className="mt-5 space-y-3">
                  <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[14px] text-white/75 transition-colors hover:text-[var(--accent)]">
                    <MessageCircle className="h-4 w-4 text-[var(--accent)]" /> WhatsApp {brand.phone}
                  </a>
                  <a href={`mailto:${brand.email}`} className="flex items-center gap-3 text-[14px] text-white/75 transition-colors hover:text-[var(--accent)]">
                    <Mail className="h-4 w-4 text-[var(--accent)]" /> {brand.email}
                  </a>
                  <a href={brand.booking} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[14px] text-white/75 transition-colors hover:text-[var(--accent)]">
                    <Calendar className="h-4 w-4 text-[var(--accent)]" /> Book a 30-min call
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.04] p-7">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <p className="text-[13px] leading-[1.75] text-white/70">
                    No pressure, no sales sequence. If we&apos;re not the right
                    fit, we&apos;ll say so and point you somewhere better.
                  </p>
                </div>
                <Link
                  href="/process"
                  className="mt-5 inline-flex items-center gap-2 font-display text-[13px] text-[var(--accent)] transition-all hover:gap-3"
                >
                  See how we work <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
