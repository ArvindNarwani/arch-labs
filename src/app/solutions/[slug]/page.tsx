import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getSolutions } from "@/lib/cms";

type Props = { params: { slug: string } };

const serviceParam: Record<string, string> = {
  build: "Web Development",
  grow: "SEO & Performance",
  train: "Data Annotation",
};

export async function generateStaticParams() {
  const solutions = await getSolutions();
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const solutions = await getSolutions();
  const solution = solutions.find((s) => s.slug === params.slug);
  if (!solution) return {};
  return {
    title: `${solution.name} — ${solution.serviceLabel}`,
    description: `${solution.outcome} ${solution.description}`,
    alternates: { canonical: `/solutions/${solution.slug}` },
    openGraph: {
      title: `${solution.name} | Arch Labs`,
      description: solution.outcome,
      url: `https://arch-labs.studio/solutions/${solution.slug}`,
    },
  };
}

export default async function SolutionPage({ params }: Props) {
  const solutions = await getSolutions();
  const solution = solutions.find((s) => s.slug === params.slug);
  if (!solution) notFound();

  const quoteHref = `/get-a-quote?service=${encodeURIComponent(
    serviceParam[solution.service],
  )}&package=${solution.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.name,
    serviceType: solution.serviceLabel,
    description: solution.description,
    url: `https://arch-labs.studio/solutions/${solution.slug}`,
    provider: {
      "@type": "Organization",
      name: "Arch Labs",
      url: "https://arch-labs.studio",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      description: solution.pricing,
      url: `https://arch-labs.studio/solutions/${solution.slug}`,
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://arch-labs.studio" },
        { "@type": "ListItem", position: 2, name: "Solutions", item: "https://arch-labs.studio/solutions" },
        {
          "@type": "ListItem",
          position: 3,
          name: solution.name,
          item: `https://arch-labs.studio/solutions/${solution.slug}`,
        },
      ],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: solution.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <main className="min-h-screen bg-[#07080a]">
      <JsonLd data={schema} />
      <JsonLd data={faqSchema} />
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          <Breadcrumbs
            items={[
              { label: "Solutions", href: "/solutions" },
              { label: solution.name },
            ]}
          />
          <p className="label mb-6">{solution.serviceLabel}</p>
          <h1 className="headline max-w-[900px] text-[clamp(2.4rem,6vw,4.8rem)] text-white">
            {solution.name}
          </h1>
          <p className="mt-5 max-w-[720px] font-display text-lg text-[var(--accent)]">
            {solution.outcome}
          </p>
          <p className="body-lg mt-4 max-w-[720px]">{solution.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href={quoteHref} className="btn-primary">
              Request this package <ArrowUpRight className="h-4 w-4" />
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[13px] text-white/55">
              <Clock className="h-4 w-4" /> {solution.timeline}
            </span>
            <span className="rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/[0.05] px-4 py-2 font-display text-[13px] text-[var(--accent)]">
              {solution.pricing}
            </span>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_0.62fr]">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-white">
                What&apos;s included
              </h2>
              <ul className="mt-6 space-y-4">
                {solution.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[#cfcfd3]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span className="leading-[1.8]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-7">
                <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-white/55">
                  Ideal for
                </p>
                <p className="mt-3 text-[14px] leading-[1.8] text-[#b8b8bd]">
                  {solution.idealFor}
                </p>
                <div className="mt-6 border-t border-white/10 pt-5 text-[13px] text-white/55">
                  <p className="flex justify-between gap-4 py-1">
                    <span>Timeline</span>
                    <span className="text-white">{solution.timeline}</span>
                  </p>
                  <p className="flex justify-between gap-4 py-1">
                    <span>Pricing</span>
                    <span className="text-white">{solution.pricing}</span>
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.04] p-7">
                <h2 className="font-display text-lg font-semibold text-white">
                  Start with this package
                </h2>
                <p className="mt-2 text-[13px] leading-[1.75] text-[#b8b8bd]">
                  Send your context and we&apos;ll confirm fit, scope, and price
                  within 24 hours.
                </p>
                <Link href={quoteHref} className="btn-primary mt-5 !px-6 !py-3 !text-[13px]">
                  Get a quote <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="font-display text-2xl font-semibold text-white">FAQ</h2>
            <div className="mt-6 space-y-3">
              {solution.faqs.map((faq) => (
                <details key={faq.q} className="group rounded-xl border border-white/10 bg-white/[0.02] p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[15px] font-medium text-white/90">
                    {faq.q}
                    <span className="text-[var(--accent)] transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-[14px] leading-[1.8] text-[#a8a8ad]">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-5">
            <Link href="/solutions" className="font-display text-sm text-[var(--accent)] hover:underline">
              ← All solutions
            </Link>
            <Link href="/process" className="font-display text-sm text-white/55 hover:text-white">
              How we deliver
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
