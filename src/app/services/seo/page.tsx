import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RelatedSolutions from "@/components/RelatedSolutions";
import ServiceFaq from "@/components/ServiceFaq";

export const metadata: Metadata = {
  title: "SEO & Performance",
  description: "We fix what’s slow, strengthen what’s weak, and structure your site so search engines and real customers can understand it.",
  alternates: { canonical: "/services/seo" },
};


export default function Page() {
  return (
    <main className="min-h-screen bg-[#07080a]">
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          <p className="label mb-6">Grow / SEO & Performance</p>
          <h1 className="headline max-w-[980px] text-[clamp(2.2rem,5.8vw,4.8rem)] text-white">Get found. Load fast. Turn traffic into growth.</h1>
          <p className="body-lg mt-6 max-w-[720px]">We fix what’s slow, strengthen what’s weak, and structure your site so search engines and real customers can understand it.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/get-a-quote?service=SEO%20%26%20Performance" className="btn-primary">Start a project <ArrowUpRight className="h-4 w-4" /></Link>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
              <p className="font-display text-[11px] font-semibold tracking-[0.25em] text-[var(--accent)] uppercase">Who it&apos;s for</p>
              <ul className="mt-6 space-y-3">
                                    <li key="Websites that load slowly or fail Core Web Vitals" className="flex items-start gap-3 text-[14px] text-white/75"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" /><span className="leading-[1.7]">Websites that load slowly or fail Core Web Vitals</span></li>
                    <li key="Businesses not showing up for the right searches" className="flex items-start gap-3 text-[14px] text-white/75"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" /><span className="leading-[1.7]">Businesses not showing up for the right searches</span></li>
                    <li key="Teams launching a new site that needs a strong SEO foundation" className="flex items-start gap-3 text-[14px] text-white/75"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" /><span className="leading-[1.7]">Teams launching a new site that needs a strong SEO foundation</span></li>
                    <li key="Anyone who wants measurable, compounding organic growth" className="flex items-start gap-3 text-[14px] text-white/75"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" /><span className="leading-[1.7]">Anyone who wants measurable, compounding organic growth</span></li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
              <p className="font-display text-[11px] font-semibold tracking-[0.25em] text-[var(--accent)] uppercase">What you get</p>
              <ul className="mt-6 space-y-3">
                                <li key="Technical SEO audits & fixes" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">Technical SEO audits & fixes</span></li>
                <li key="Core Web Vitals & speed optimization" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">Core Web Vitals & speed optimization</span></li>
                <li key="On-page SEO & content structure" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">On-page SEO & content structure</span></li>
                <li key="Indexing, metadata & schema setup" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">Indexing, metadata & schema setup</span></li>
                <li key="Analytics setup & reporting" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">Analytics setup & reporting</span></li>
                <li key="Conversion-focused recommendations" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">Conversion-focused recommendations</span></li>

              </ul>
            </div>
          </div>

          <div className="mt-16">
            <p className="label mb-6">How it works</p>
            <h2 className="headline text-[clamp(1.8rem,4vw,3rem)] text-white">A clear process. <span className="text-white/35">No guesswork.</span></h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                <div key="Audit — find the real technical and content blockers" className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <p className="font-display text-xs tracking-[0.2em] text-[var(--accent)] uppercase">Step 01</p>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#cfcfd3]">Audit — find the real technical and content blockers</p>
                </div>
                <div key="Prioritize — fix what moves the needle first" className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <p className="font-display text-xs tracking-[0.2em] text-[var(--accent)] uppercase">Step 02</p>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#cfcfd3]">Prioritize — fix what moves the needle first</p>
                </div>
                <div key="Implement — speed, structure, and on-page improvements" className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <p className="font-display text-xs tracking-[0.2em] text-[var(--accent)] uppercase">Step 03</p>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#cfcfd3]">Implement — speed, structure, and on-page improvements</p>
                </div>
                <div key="Measure — track rankings, traffic, and conversions" className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <p className="font-display text-xs tracking-[0.2em] text-[var(--accent)] uppercase">Step 04</p>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#cfcfd3]">Measure — track rankings, traffic, and conversions</p>
                </div>
            </div>
          </div>

          <RelatedSolutions service="grow" />

          <ServiceFaq
            items={[
              {
                q: "How long until SEO shows results?",
                a: "Technical fixes can show in weeks. Rankings and traffic usually take 3–6 months, depending on competition and content.",
              },
              {
                q: "Do you guarantee page-one rankings?",
                a: "No. Anyone who guarantees a position is guessing. We commit to the work, track leading indicators, and report the evidence.",
              },
              {
                q: "Can you work with our developer?",
                a: "Yes. We deliver a prioritized fix list, or implement the changes ourselves.",
              },
            ]}
          />

          <div className="mt-16 rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.04] p-8 sm:p-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white">Ready to grow?</h3>
              <p className="mt-2 text-[15px] text-[#b8b8bd]">Tell us about your project. We’ll reply within 24 hours with a clear next step.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/get-a-quote?service=SEO%20%26%20Performance" className="btn-primary">Get a quote <ArrowUpRight className="h-4 w-4" /></Link>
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
