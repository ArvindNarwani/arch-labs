import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Code2, LineChart, BrainCircuit } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getServices } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Services",
  description: "Arch Labs services: full-stack web development, SEO & performance growth, and data annotation for AI teams.",
  alternates: { canonical: "/services" },
};

const icons = [Code2, LineChart, BrainCircuit];

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <main className="min-h-screen bg-[#07080a]">
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          <p className="label mb-6">Services</p>
          <h1 className="headline max-w-[980px] text-[clamp(2.4rem,6vw,5rem)] text-white">
            Three specialties.
            <br />
            <span className="text-white/55">Built for real outcomes.</span>
          </h1>
          <p className="body-lg mt-6 max-w-[680px]">
            We donâ€™t do everything. We do three things exceptionally well â€” build powerful web products, grow them with SEO, and train AI with precise data annotation.
          </p>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = icons[i % icons.length];
              return (
                <Link key={s.id} href={`/services/${s.slug}`} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.015] p-8 sm:p-9 transition-all duration-500 hover:border-[var(--accent)]/30 hover:-translate-y-1">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--accent)]/0 blur-3xl transition-all duration-500 group-hover:bg-[var(--accent)]/10" />
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.07] text-[var(--accent)]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-display text-[12px] tracking-[0.2em] text-white/55">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-10 font-display text-[11px] font-semibold tracking-[0.28em] text-[var(--accent)] uppercase">{s.pillar}</p>
                  <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white">{s.title}</h2>
                  <p className="mt-4 text-[15px] leading-[1.85] text-[#a8a8ad]">{s.summary}</p>
                  <div className="mt-8 flex items-center gap-2 font-display text-[13px] font-medium text-white/55 transition-colors duration-300 group-hover:text-[var(--accent)]">
                    <span>Explore service</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-16 rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.04] p-8 sm:p-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white">Not sure what you need?</h3>
              <p className="mt-2 text-[15px] text-[#b8b8bd]">Tell us your goal â€” weâ€™ll recommend the right path within 24 hours.</p>
            </div>
            <Link href="/get-a-quote" className="btn-primary self-start">Start a project <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
