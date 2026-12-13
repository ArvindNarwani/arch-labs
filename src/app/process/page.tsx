import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { brand, process as steps } from "@/lib/data";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How Arch Labs works — Discover, Design & Plan, Build & Execute, Review & QA, Launch & Support. Clear scope, weekly progress, and a clean handover.",
  alternates: { canonical: "/process" },
  openGraph: {
    title: "How Arch Labs Works | Process",
    description:
      "Five steps from first conversation to launch: Discover, Design & Plan, Build & Execute, Review & QA, Launch & Support.",
    url: "https://arch-labs.studio/process",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://arch-labs.studio",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Process",
      item: "https://arch-labs.studio/process",
    },
  ],
};

export default function ProcessPage() {
  return (
    <main className="min-h-screen bg-[#07080a]">
      <JsonLd data={breadcrumbSchema} />
      <Navbar />

      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          <Breadcrumbs items={[{ label: "Process" }]} />
          <p className="label mb-6">How we work</p>
          <h1 className="headline max-w-[980px] text-[clamp(2.4rem,6vw,5rem)] text-white">
            Five steps.
            <br />
            <span className="text-white/35">No surprises.</span>
          </h1>
          <p className="body-lg mt-6 max-w-[720px]">
            A clear path from first conversation to launch — with defined inputs,
            outputs, and decision points at every step. You always know what
            happens next, who owns it, and what you get.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/#contact" className="btn-primary">
              Start a project <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/#process"
              className="inline-flex items-center gap-2 font-display text-sm text-[var(--accent)] transition-all hover:gap-3"
            >
              See the scroll story <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 grid gap-3 sm:grid-cols-5">
            {steps.map((step) => (
              <a
                key={step.step}
                href={`#step-${step.step}`}
                className="group rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/30"
              >
                <span className="font-display text-[10px] tracking-[0.22em] text-[var(--accent)]">
                  {step.step}
                </span>
                <p className="mt-2 font-display text-sm font-semibold text-white">
                  {step.title}
                </p>
                <p className="mt-1 text-[12px] text-white/45">{step.duration}</p>
              </a>
            ))}
          </div>

          <div className="mt-16 space-y-5">
            {steps.map((step) => (
              <article
                key={step.step}
                id={`step-${step.step}`}
                className="scroll-mt-28 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
              >
                <div className="grid lg:grid-cols-[0.36fr_0.64fr]">
                  <div className="border-b border-white/10 p-8 sm:p-10 lg:border-b-0 lg:border-r">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-display text-[11px] font-semibold tracking-[0.25em] text-[var(--accent)] uppercase">
                        Step {step.step}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-white/55">
                        <Clock className="h-3.5 w-3.5" />
                        {step.duration}
                      </span>
                    </div>
                    <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                      {step.title}
                    </h2>
                    <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">
                      {step.text}
                    </p>
                  </div>

                  <div className="grid gap-8 p-8 sm:p-10 md:grid-cols-3">
                    <StepList title="What we do" items={step.ourActions} />
                    <StepList title="What you do" items={step.clientActions} />
                    <StepList
                      title="What you get"
                      items={step.deliverables}
                      accent
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16">
            <p className="label mb-6">How we keep it smooth</p>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "Weekly demos",
                  text: "You see working software every week, not a status report.",
                },
                {
                  title: "Fixed scope",
                  text: "Changes are documented, priced, and approved before they enter the build.",
                },
                {
                  title: "Clean handover",
                  text: "Code, accounts, documentation, and training are yours from day one.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
                >
                  <h3 className="font-display text-[15px] font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.75] text-[#a8a8ad]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-6 rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.04] p-8 sm:p-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-white">
                Start with Discover.
              </h2>
              <p className="mt-2 max-w-[560px] text-[15px] text-[#b8b8bd]">
                Tell us the goal. We&apos;ll come back with scope, timeline, and
                a clear next step within 24 hours.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/#contact" className="btn-primary">
                Start a project <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={brand.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Book a call
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function StepList({
  title,
  items,
  accent = false,
}: {
  title: string;
  items: string[];
  accent?: boolean;
}) {
  return (
    <div>
      <p className="font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
        {title}
      </p>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-[13px] leading-[1.75] text-[#b8b8bd]"
          >
            <CheckCircle2
              className={
                accent
                  ? "mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                  : "mt-0.5 h-3.5 w-3.5 shrink-0 text-white/30"
              }
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
