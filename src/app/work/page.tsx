import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getCaseStudies } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected work by Arch Labs â€” real products built for performance, clarity, and growth.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const projects = await getCaseStudies();
  return (
    <main className="min-h-screen bg-[#07080a]">
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          <p className="label mb-6">Selected work</p>
          <h1 className="headline max-w-[980px] text-[clamp(2.4rem,6vw,5rem)] text-white">
            Real projects.
            <br />
            <span className="text-white/55">Real outcomes.</span>
          </h1>
          <p className="body-lg mt-6 max-w-[680px]">
            A look at the products we&apos;ve built and improved â€” focused on clarity, performance, and results that matter.
          </p>
          <p className="mt-4 max-w-[680px] text-[13px] leading-[1.75] text-white/55">
            These are project examples. Formal case studies with measured results are published only with client permission.
          </p>

          <div className="mt-16 space-y-6">
            {projects.map((p) => (
              <article key={p.slug} className="group grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] lg:grid-cols-[1.1fr_0.9fr]">
                <Link href={`/work/${p.slug}`} className="relative min-h-[280px] overflow-hidden sm:min-h-[380px]">
                  <Image src={p.image} alt={p.name} fill className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" sizes="(max-width: 1024px) 100vw, 60vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d10]/70 via-transparent to-transparent lg:bg-gradient-to-r" />
                  <div className="absolute left-6 top-6">
                    <span className="inline-flex rounded-full border border-white/15 bg-black/30 px-4 py-2 font-display text-[10px] tracking-[0.2em] text-white/85 uppercase backdrop-blur-md">{p.category}</span>
                  </div>
                </Link>
                <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                  <p className="font-display text-[11px] tracking-[0.25em] text-[var(--accent)] uppercase">{p.outcome}</p>
                  <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{p.name}</h2>
                  <p className="mt-5 text-[15px] leading-[1.9] text-[#a8a8ad]">{p.description}</p>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border border-white/10 px-4 py-2 font-display text-[11px] tracking-wide text-white/65">{t}</span>
                    ))}
                  </div>
                  <div className="mt-10 flex flex-wrap items-center gap-4 font-display text-sm">
                    <Link href={`/work/${p.slug}`} className="inline-flex items-center gap-2 text-[var(--accent)] hover:underline">View project <ArrowUpRight className="h-4 w-4" /></Link>
                    {p.href ? <a href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/60 hover:text-white">Visit live site <ArrowUpRight className="h-4 w-4" /></a> : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
