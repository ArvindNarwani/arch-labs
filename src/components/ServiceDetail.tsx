import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import RelatedSolutions from "@/components/RelatedSolutions";
import ServiceFaq from "@/components/ServiceFaq";
import { getServices, getSolutions } from "@/lib/cms";

const SERVICE_KEY: Record<string, "build" | "grow" | "train"> = {
  "web-development": "build",
  seo: "grow",
  "data-annotation": "train",
};

export default async function ServiceDetail({ slug }: { slug: string }) {
  const [services, solutions] = await Promise.all([getServices(), getSolutions()]);
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const body = service.body;
  const quoteHref = `/get-a-quote?service=${encodeURIComponent(
    body?.quoteService ?? service.pillar,
  )}`;
  const related = solutions.filter((s) => s.service === (SERVICE_KEY[slug] ?? "build"));

  return (
    <>
      <p className="label mb-6">{body?.label ?? service.pillar}</p>
      <h1 className="headline max-w-[980px] text-[clamp(2.2rem,5.8vw,4.8rem)] text-white">
        {body?.headline ?? service.title}
      </h1>
      <p className="body-lg mt-6 max-w-[720px]">{service.summary}</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href={quoteHref} className="btn-primary">
          Start a project <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-16 grid gap-6 lg:grid-cols-2">
        {service.whoFor.length ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
              Who it&apos;s for
            </p>
            <ul className="mt-6 space-y-3">
              {service.whoFor.map((entry) => (
                <li key={entry} className="flex items-start gap-3 text-[14px] text-white/75">
                  <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span className="leading-[1.7]">{entry}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {service.deliverables.length ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
              What you get
            </p>
            <ul className="mt-6 space-y-3">
              {service.deliverables.map((entry) => (
                <li key={entry} className="flex items-start gap-3 text-[14px] text-white/75">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span className="leading-[1.7]">{entry}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      {body?.steps?.length ? (
        <div className="mt-16">
          <p className="label mb-6">How it works</p>
          <h2 className="headline text-[clamp(1.8rem,4vw,3rem)] text-white">
            A clear process. <span className="text-white/55">No guesswork.</span>
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {body.steps.map((step, index) => (
              <div key={step} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <p className="font-display text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                  Step {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-3 text-[15px] leading-[1.8] text-[#cfcfd3]">{step}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <RelatedSolutions items={related} />

      {body?.faqs?.length ? <ServiceFaq items={body.faqs} /> : null}

      <div className="mt-16 flex flex-col gap-6 rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.04] p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div>
          <h3 className="font-display text-2xl font-semibold text-white">Ready to start?</h3>
          <p className="mt-2 text-[15px] text-[#b8b8bd]">
            Tell us about your project. We&apos;ll reply within 24 hours with a clear next step.
          </p>
        </div>
        <Link href={quoteHref} className="btn-primary">
          Get a quote <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-10">
        <Link href="/services" className="font-display text-sm text-[var(--accent)] hover:underline">
          â† All services
        </Link>
      </div>
    </>
  );
}
