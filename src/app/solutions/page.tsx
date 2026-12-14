import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getSolutions } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Fixed-scope packages from Arch Labs: website launches, web app MVPs, SEO audits and growth sprints, annotation pilots, and managed annotation teams.",
  alternates: { canonical: "/solutions" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Solutions",
  url: "https://arch-labs.studio/solutions",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://arch-labs.studio" },
      { "@type": "ListItem", position: 2, name: "Solutions", item: "https://arch-labs.studio/solutions" },
    ],
  },
};

const filters = [
  { id: "all", label: "All" },
  { id: "build", label: "Build" },
  { id: "grow", label: "Grow" },
  { id: "train", label: "Train" },
];

export default async function SolutionsPage({
  searchParams,
}: {
  searchParams: { service?: string };
}) {
  const solutions = await getSolutions();
  const active = filters.some((f) => f.id === searchParams.service)
    ? (searchParams.service as string)
    : "all";
  const visible =
    active === "all" ? solutions : solutions.filter((s) => s.service === active);

  return (
    <main className="min-h-screen bg-[#07080a]">
      <JsonLd data={schema} />
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          <Breadcrumbs items={[{ label: "Solutions" }]} />
          <p className="label mb-6">Solutions</p>
          <h1 className="headline max-w-[980px] text-[clamp(2.4rem,6vw,5rem)] text-white">
            Fixed scope.
            <br />
            <span className="text-white/55">Clear outcomes.</span>
          </h1>
          <p className="body-lg mt-6 max-w-[700px]">
            Packages for the work most teams need first. Every package has a
            defined outcome, inclusions, timeline, and pricing model â€” and every
            one starts with a conversation.
          </p>

          <div className="mt-10 flex flex-wrap gap-2">
            {filters.map((filter) => {
              const href = filter.id === "all" ? "/solutions" : `/solutions?service=${filter.id}`;
              const isActive = filter.id === active;
              return (
                <Link
                  key={filter.id}
                  href={href}
                  className={
                    isActive
                      ? "rounded-full border border-[var(--accent)] bg-[var(--accent)] px-5 py-2.5 font-display text-[12px] font-semibold text-[#0a0a0a]"
                      : "rounded-full border border-white/15 px-5 py-2.5 font-display text-[12px] text-white/65 transition-colors hover:border-white/35 hover:text-white"
                  }
                >
                  {filter.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((solution) => (
              <Link
                key={solution.slug}
                href={`/solutions/${solution.slug}`}
                className="group flex flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.015] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--accent)]/30"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-white/10 px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.18em] text-white/55">
                    {solution.serviceLabel}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-white/55 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-semibold text-white">
                  {solution.name}
                </h2>
                <p className="mt-2 text-[14px] font-medium text-[var(--accent)]">
                  {solution.outcome}
                </p>
                <p className="mt-4 flex-1 text-[14px] leading-[1.8] text-[#a8a8ad]">
                  {solution.description}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 font-display text-[12px]">
                  <span className="text-white/55">{solution.timeline}</span>
                  <span className="text-white">{solution.pricing}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 flex flex-col gap-6 rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.04] p-8 sm:p-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-white">
                Need something custom?
              </h2>
              <p className="mt-2 max-w-[560px] text-[15px] text-[#b8b8bd]">
                Tell us the goal. We&apos;ll shape a scope around it and reply
                within 24 hours.
              </p>
            </div>
            <Link href="/get-a-quote" className="btn-primary shrink-0">
              Get a quote <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
