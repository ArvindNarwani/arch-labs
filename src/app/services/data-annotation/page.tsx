import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RelatedSolutions from "@/components/RelatedSolutions";
import ServiceFaq from "@/components/ServiceFaq";

export const metadata: Metadata = {
  title: "Data Annotation for AI",
  description: "High-quality, quality-controlled annotation for ML teams — with structured workflows, clear guidelines, and confidentiality you can trust.",
  alternates: { canonical: "/services/data-annotation" },
};


export default function Page() {
  return (
    <main className="min-h-screen bg-[#07080a]">
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          <p className="label mb-6">Train / Data Annotation for AI</p>
          <h1 className="headline max-w-[980px] text-[clamp(2.2rem,5.8vw,4.8rem)] text-white">Precise data labeling that trains smarter AI.</h1>
          <p className="body-lg mt-6 max-w-[720px]">High-quality, quality-controlled annotation for ML teams — with structured workflows, clear guidelines, and confidentiality you can trust.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/get-a-quote?service=Data%20Annotation" className="btn-primary">Start a project <ArrowUpRight className="h-4 w-4" /></Link>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
              <p className="font-display text-[11px] font-semibold tracking-[0.25em] text-[var(--accent)] uppercase">Who it&apos;s for</p>
              <ul className="mt-6 space-y-3">
                                    <li key="AI/ML teams that need reliable labeled data" className="flex items-start gap-3 text-[14px] text-white/75"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" /><span className="leading-[1.7]">AI/ML teams that need reliable labeled data</span></li>
                    <li key="Startups building computer vision or NLP products" className="flex items-start gap-3 text-[14px] text-white/75"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" /><span className="leading-[1.7]">Startups building computer vision or NLP products</span></li>
                    <li key="Companies that need secure, NDA-ready data handling" className="flex items-start gap-3 text-[14px] text-white/75"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" /><span className="leading-[1.7]">Companies that need secure, NDA-ready data handling</span></li>
                    <li key="Teams that need scalable throughput without sacrificing quality" className="flex items-start gap-3 text-[14px] text-white/75"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" /><span className="leading-[1.7]">Teams that need scalable throughput without sacrificing quality</span></li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
              <p className="font-display text-[11px] font-semibold tracking-[0.25em] text-[var(--accent)] uppercase">What you get</p>
              <ul className="mt-6 space-y-3">
                                <li key="Image, text & document annotation" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">Image, text & document annotation</span></li>
                <li key="Bounding boxes, classification, tagging & extraction" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">Bounding boxes, classification, tagging & extraction</span></li>
                <li key="Clear labeling guidelines & edge-case handling" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">Clear labeling guidelines & edge-case handling</span></li>
                <li key="Multi-pass QA & accuracy checks" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">Multi-pass QA & accuracy checks</span></li>
                <li key="Secure handling and NDA-ready workflows" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">Secure handling and NDA-ready workflows</span></li>
                <li key="Scalable delivery for growing datasets" className="flex items-start gap-3 text-[14px] text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" /><span className="leading-[1.7]">Scalable delivery for growing datasets</span></li>

              </ul>
            </div>
          </div>

          <div className="mt-16">
            <p className="label mb-6">How it works</p>
            <h2 className="headline text-[clamp(1.8rem,4vw,3rem)] text-white">A clear process. <span className="text-white/35">No guesswork.</span></h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                <div key="Guidelines — define labels, edge cases, and quality targets" className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <p className="font-display text-xs tracking-[0.2em] text-[var(--accent)] uppercase">Step 01</p>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#cfcfd3]">Guidelines — define labels, edge cases, and quality targets</p>
                </div>
                <div key="Pilot batch — calibrate quality before scaling" className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <p className="font-display text-xs tracking-[0.2em] text-[var(--accent)] uppercase">Step 02</p>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#cfcfd3]">Pilot batch — calibrate quality before scaling</p>
                </div>
                <div key="Annotate & QA — multi-pass review for consistency" className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <p className="font-display text-xs tracking-[0.2em] text-[var(--accent)] uppercase">Step 03</p>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#cfcfd3]">Annotate & QA — multi-pass review for consistency</p>
                </div>
                <div key="Deliver — structured, ready-to-train datasets" className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <p className="font-display text-xs tracking-[0.2em] text-[var(--accent)] uppercase">Step 04</p>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#cfcfd3]">Deliver — structured, ready-to-train datasets</p>
                </div>
            </div>
          </div>

          <RelatedSolutions service="train" />

          <ServiceFaq
            items={[
              {
                q: "What data types do you handle?",
                a: "Image, text, and document annotation today. Video and audio are scoped case by case.",
              },
              {
                q: "How is quality measured?",
                a: "Multi-pass QA against an agreed sample, with an error breakdown by label and edge case.",
              },
              {
                q: "How is our data protected?",
                a: "NDA, private storage with restricted access, and deletion on request. See the Security page for details.",
              },
            ]}
          />

          <div className="mt-16 rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.04] p-8 sm:p-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white">Ready to train?</h3>
              <p className="mt-2 text-[15px] text-[#b8b8bd]">Tell us about your project. We’ll reply within 24 hours with a clear next step.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/get-a-quote?service=Data%20Annotation" className="btn-primary">Get a quote <ArrowUpRight className="h-4 w-4" /></Link>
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
