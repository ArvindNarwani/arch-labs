import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RelatedSolutions from "@/components/RelatedSolutions";
import ServiceFaq from "@/components/ServiceFaq";

export const metadata: Metadata = {
  title: "Web Development",
  description: "From company websites to custom web apps and portals, we engineer products that load fast, feel premium, and scale with your business.",
  alternates: { canonical: "/services/web-development" },
};


export default function Page() {
  return (
    <main className="min-h-screen bg-[#07080a]">
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          <p className="label mb-6">Build / Web Development</p>
          <h1 className="headline max-w-[980px] text-[clamp(2.2rem,5.8vw,4.8rem)] text-white">Web products that are fast, polished, and built to last.</h1>
          <p className="body-lg mt-6 max-w-[720px]">From company websites to custom web apps and portals, we engineer products that load fast, feel premium, and scale with your business.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/get-a-quote?service=Web%20Development" className="btn-primary">Start a project <ArrowUpRight className="h-4 w-4" /></Link>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
              <p className="font-display text-[11px] font-semibold tracking-[0.25em] text-[var(--accent)] uppercase">Who it&apos;s for</p>
              <ul className="mt-6 space-y-3">
                                    <li key="Businesses that need a credible, high-converting website" className="flex items-start gap-3 text-[14px] text-white/75"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" /><span className="leading-[1.7]">Businesses that need a credible, high-converting website</span></li>
                    <li key="Teams building a custom portal, dashboard, or web app" className="flex items-start gap-3 text-[14px] text-white/75"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" /><span className="leading-[1.7]">Teams building a custom portal, dashboard, or web app</span></li>
                    <li key="E-commerce brands that want a smooth shopping experience" className="flex items-start gap-3 text-[14px] text-white/75"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" /><span className="leading-[1.7]">E-commerce brands that want a smooth shopping experience</span></li>
                    <li key="Founders who want production-ready quality, not templates" className="flex items-start gap-3 text-[14px] text-white/75"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" /><span className="leading-[1.7]">Founders who want production-ready quality, not templates</span></li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
              <p className="font-display text-[11px] font-semibold tracking-[0.25em] text-[var(--accent)] uppercase">What you get</p>
              <ul className="mt-6 space-y-3">
                                <li key="Custom websites & landing pages" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">Custom websites & landing pages</span></li>
                <li key="Full-stack web apps, portals & dashboards" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">Full-stack web apps, portals & dashboards</span></li>
                <li key="WordPress / WooCommerce builds" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">WordPress / WooCommerce builds</span></li>
                <li key="API integrations & CMS setup" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">API integrations & CMS setup</span></li>
                <li key="Performance, accessibility & SEO-ready foundations" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">Performance, accessibility & SEO-ready foundations</span></li>
                <li key="Deployment, handover & support" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">Deployment, handover & support</span></li>

              </ul>
            </div>
          </div>

          <div className="mt-16">
            <p className="label mb-6">How it works</p>
            <h2 className="headline text-[clamp(1.8rem,4vw,3rem)] text-white">A clear process. <span className="text-white/35">No guesswork.</span></h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                <div key="Discovery & scope — goals, users, and success metrics" className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <p className="font-display text-xs tracking-[0.2em] text-[var(--accent)] uppercase">Step 01</p>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#cfcfd3]">Discovery & scope — goals, users, and success metrics</p>
                </div>
                <div key="UX/UI & architecture — clear structure before code" className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <p className="font-display text-xs tracking-[0.2em] text-[var(--accent)] uppercase">Step 02</p>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#cfcfd3]">UX/UI & architecture — clear structure before code</p>
                </div>
                <div key="Build in fast iterations — visible progress every week" className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <p className="font-display text-xs tracking-[0.2em] text-[var(--accent)] uppercase">Step 03</p>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#cfcfd3]">Build in fast iterations — visible progress every week</p>
                </div>
                <div key="QA & launch — performance, security, and a smooth handover" className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <p className="font-display text-xs tracking-[0.2em] text-[var(--accent)] uppercase">Step 04</p>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#cfcfd3]">QA & launch — performance, security, and a smooth handover</p>
                </div>
            </div>
          </div>

          <RelatedSolutions service="build" />

          <ServiceFaq
            items={[
              {
                q: "How long does a project take?",
                a: "A marketing site is usually 3–5 weeks. A custom web app or portal is 6–10 weeks. We confirm the timeline after Discovery.",
              },
              {
                q: "Do you work with WordPress as well as custom code?",
                a: "Yes. We build WordPress/WooCommerce when it fits and custom Next.js when you need performance or bespoke workflows.",
              },
              {
                q: "Who owns the code and accounts?",
                a: "You do. Source code, hosting, and domain accounts are handed over at launch.",
              },
            ]}
          />

          <div className="mt-16 rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.04] p-8 sm:p-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white">Ready to build?</h3>
              <p className="mt-2 text-[15px] text-[#b8b8bd]">Tell us about your project. We’ll reply within 24 hours with a clear next step.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/get-a-quote?service=Web%20Development" className="btn-primary">Get a quote <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </div>

          <div className="mt-10">
            <Link href="/services" className="font-display text-sm text-[var(--accent)] hover:underline">← All services</Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
