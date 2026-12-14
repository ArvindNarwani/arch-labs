import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { brand } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Arch Labs (arch-labs.studio).",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return (
    <main className="min-h-screen bg-[#07080a]">
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell max-w-[900px]">
          <p className="label mb-6">Legal</p>
          <h1 className="headline text-[clamp(2.2rem,6vw,4rem)] text-white">Privacy Policy</h1>
          <p className="mt-5 text-[15px] text-white/55">Last updated: December 11, 2026</p>
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-7 sm:p-10">
            <p className="text-[15px] leading-[1.9] text-[#b8b8bd]">
              This page explains how <span className="text-white">{brand.name}</span> (&quot;we&quot;, &quot;us&quot;) handles information and the terms for using
              <span className="text-white"> arch-labs.studio</span>. Questions? Email <a className="text-[var(--accent)] underline" href={`mailto:${brand.email}`}>{brand.email}</a>.
            </p>
            
          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold text-white">Information we collect</h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">When you contact us (via the form, email, WhatsApp, or a booking request), we may receive your name, email, phone number, company, project details, and any message you choose to send.</p>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">We also collect basic technical data that standard hosting/analytics tools may provide (such as browser type, device, and pages visited) to keep the site reliable and improve it.</p>
          </div>
          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold text-white">How we use information</h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">We use your information to respond to inquiries, provide proposals, deliver services, communicate about projects, and improve our website and services.</p>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">We do not sell your personal information.</p>
          </div>
          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold text-white">Data sharing</h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">We may use trusted service providers to operate our business (for example: hosting, email, form processing such as Formspree, and scheduling tools). They only receive information needed to provide their service.</p>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">We may disclose information if required by law or to protect our rights and safety.</p>
          </div>
          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold text-white">Data security &amp; confidentiality</h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">We take reasonable technical and organizational measures to protect information. For data-annotation and client projects, we follow confidentiality practices and can sign an NDA upon request.</p>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">No method of transmission or storage is 100% secure, but we work to protect your data with care.</p>
          </div>
          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold text-white">Your choices</h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">You can request access, correction, or deletion of your personal information by emailing us. We will respond within a reasonable time.</p>
          </div>
            <div className="mt-12 border-t border-white/10 pt-6">
              <Link href="/" className="font-display text-sm text-[var(--accent)] hover:underline">â† Back to home</Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
