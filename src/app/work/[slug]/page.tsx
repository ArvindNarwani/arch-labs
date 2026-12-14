import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getCaseStudies } from "@/lib/cms";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  const projects = await getCaseStudies();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const projects = await getCaseStudies();
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) return {};
  return {
    title: `${p.name} | Project`,
    description: p.description,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      title: `${p.name} | Arch Labs`,
      description: p.description,
      url: `https://arch-labs.studio/work/${p.slug}`,
      images: [{ url: p.image }],
    },
  };
}

export default async function CaseStudy({ params }: Props) {
  const projects = await getCaseStudies();
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) notFound();

  return (
    <main className="min-h-screen bg-[#07080a]">
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          <p className="label mb-6">{p.category}</p>
          <h1 className="headline max-w-[980px] text-[clamp(2.2rem,5.8vw,4.8rem)] text-white">{p.name}</h1>
          <p className="body-lg mt-6 max-w-[760px]">{p.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {p.href ? <a href={p.href} target="_blank" rel="noopener noreferrer" className="btn-primary">Visit live site <ArrowUpRight className="h-4 w-4" /></a> : null}
            <Link href="/get-a-quote" className={p.href ? "btn-outline" : "btn-primary"}>Start a project <ArrowUpRight className="h-4 w-4" /></Link>
          </div>

          <div className="mt-12 overflow-hidden rounded-2xl border border-white/10">
            <div className="relative aspect-[16/8] min-h-[280px]">
              <Image src={p.image} alt={p.name} fill className="object-cover" sizes="100vw" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080a]/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-white/15 bg-black/30 px-4 py-2 font-display text-[11px] tracking-wide text-white/85 backdrop-blur-md">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 lg:col-span-1">
              <p className="font-display text-[11px] font-semibold tracking-[0.25em] text-[var(--accent)] uppercase">The challenge</p>
              <p className="mt-5 text-[15px] leading-[1.9] text-[#b8b8bd]">{p.challenge}</p>
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="font-display text-[11px] tracking-[0.2em] text-white/55 uppercase">Outcome</p>
                <p className="mt-2 font-display text-lg text-white">{p.outcome}</p>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 lg:col-span-2">
              <p className="font-display text-[11px] font-semibold tracking-[0.25em] text-[var(--accent)] uppercase">What we did</p>
              <ul className="mt-6 space-y-4">
                {p.solution.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-[15px] text-[#cfcfd3]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span className="leading-[1.8]">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-[var(--accent)]/15 bg-[var(--accent)]/[0.04] p-8">
            <p className="font-display text-[11px] font-semibold tracking-[0.25em] text-[var(--accent)] uppercase">Outcomes</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {p.results.map((r) => (
                <div key={r} className="rounded-xl border border-white/10 bg-[#0b0d10]/40 p-5">
                  <p className="text-[14px] leading-[1.8] text-white/85">{r}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 rounded-2xl border border-white/10 bg-white/[0.02] p-8 sm:p-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-white">Want something like this?</h2>
              <p className="mt-2 text-[15px] text-[#b8b8bd]">Tell us what you’re building. We’ll reply within 24 hours.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/get-a-quote" className="btn-primary">Get a quote <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </div>

          <div className="mt-10">
            <Link href="/work" className="font-display text-sm text-[var(--accent)] hover:underline">? Back to work</Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
