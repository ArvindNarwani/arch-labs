import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { brand } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Arch Labs (arch-labs.studio).",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return (
    <main className="min-h-screen bg-[#07080a]">
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell max-w-[900px]">
          <p className="label mb-6">Legal</p>
          <h1 className="headline text-[clamp(2.2rem,6vw,4rem)] text-white">Terms of Service</h1>
          <p className="mt-5 text-[15px] text-white/55">Last updated: December 14, 2026</p>
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-7 sm:p-10">
            <p className="text-[15px] leading-[1.9] text-[#b8b8bd]">
              This page explains how <span className="text-white">{brand.name}</span> (&quot;we&quot;, &quot;us&quot;) handles information and the terms for using
              <span className="text-white"> arch-labs.studio</span>. Questions? Email <a className="text-[var(--accent)] underline" href={`mailto:${brand.email}`}>{brand.email}</a>.
            </p>
            
          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold text-white">Services</h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">Arch Labs provides web development, SEO/performance, and data annotation services. Specific deliverables, timelines, and pricing are agreed in a written proposal or contract for each project.</p>
          </div>
          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold text-white">Quotes &amp; payments</h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">Any quote on this website is indicative. A binding scope, price, and payment schedule are confirmed in writing before work begins.</p>
          </div>
          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold text-white">Client responsibilities</h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">Clients agree to provide timely feedback, materials, and access needed to complete the work. Delays in inputs may affect timelines.</p>
          </div>
          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold text-white">Intellectual property</h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">Unless otherwise agreed in writing, upon full payment the client owns the final deliverables created specifically for them. Arch Labs retains the right to showcase non-confidential work in its portfolio.</p>
          </div>
          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold text-white">Confidentiality</h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">We treat client materials and project data as confidential and can sign an NDA. For data annotation work, we handle data according to the agreed security and confidentiality requirements.</p>
          </div>
          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold text-white">Limitation of liability</h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">To the maximum extent permitted by law, Arch Labs is not liable for indirect or consequential damages. Our total liability for a claim is limited to the amount paid for the service giving rise to the claim.</p>
          </div>
          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold text-white">Business details</h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">
              {brand.name} · Software studio · {brand.location}
            </p>
            <p className="mt-2 text-[15px] leading-[1.9] text-[#b8b8bd]">
              <a className="text-[var(--accent)] underline" href={`mailto:${brand.email}`}>{brand.email}</a>
              {" · "}
              <a className="text-[var(--accent)] underline" href={brand.whatsapp} target="_blank" rel="noopener noreferrer">{brand.phone}</a>
            </p>
            <p className="mt-2 text-[15px] leading-[1.9] text-[#b8b8bd]">
              Service prices are shown in USD. Package prices are starting points; custom work is quoted per project.
            </p>
          </div>
          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold text-white">Contact</h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">For questions about these terms, contact us at the email above.</p>
          </div>
            <div className="mt-12 border-t border-white/10 pt-6">
              <Link href="/" className="font-display text-sm text-[var(--accent)] hover:underline">← Back to home</Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
