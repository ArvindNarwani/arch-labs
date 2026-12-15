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

type Section = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  link?: { href: string; label: string };
};

const sections: Section[] = [
  {
    title: "Information we collect",
    paragraphs: [
      "When you contact us through a form, email, WhatsApp, or a booking request, we may receive your name, email address, phone number, company, project details, budget range, timeline, and any message you choose to send.",
      "We also record where an inquiry came from (the page, referrer, and campaign parameters such as UTM tags) so we know what is working.",
      "Standard technical data may be collected by our hosting and, only with your consent, analytics providers: browser type, device type, approximate location, pages visited, and basic logs.",
    ],
  },
  {
    title: "How we use information",
    paragraphs: [
      "We use your information to respond to inquiries, prepare proposals, deliver services, communicate about projects, keep the site secure and reliable, and improve our website and services.",
      "We do not sell your personal information. We do not use client project data to train public AI models.",
    ],
  },
  {
    title: "Cookies and analytics",
    paragraphs: [
      "Essential cookies keep the site working and secure. Analytics cookies load only if you accept them; if you reject them, no analytics script runs. You can change your choice by clearing this site's data in your browser.",
      "See the Cookie Policy for the categories we use.",
    ],
    link: { href: "/cookie-policy", label: "Cookie Policy" },
  },
  {
    title: "Service providers",
    paragraphs: [
      "We use trusted providers to operate the business, and they only receive what they need to perform their service:",
    ],
    bullets: [
      "Vercel and GitHub for hosting, deployment, and source control.",
      "Supabase for the database, team authentication, and private file storage.",
      "Formspree and, where configured, Resend for delivering inquiry emails.",
      "Cal.com for discovery-call booking, if you choose to book.",
      "Google Analytics 4 and Google Search Console for aggregate traffic measurement, with analytics loaded only after consent.",
    ],
  },
  {
    title: "Retention and deletion",
    paragraphs: [
      "Inquiries are kept for up to 24 months unless they become a client relationship. Application logs are kept for 30 days, and database backups for 30 days.",
      "You can ask us to access, correct, or delete your personal information at any time. We respond within a reasonable period and confirm in writing once deletion is complete, subject to legal obligations.",
    ],
  },
  {
    title: "Security and confidentiality",
    paragraphs: [
      "We use access control, strong authentication, private storage for sensitive files, and least-privilege access. For data-annotation and client projects we follow confidentiality practices and can sign an NDA on request.",
      "No method of transmission or storage is completely secure, but we take the protection of your data seriously.",
    ],
    link: { href: "/security", label: "Security & Confidentiality" },
  },
  {
    title: "International transfers",
    paragraphs: [
      "Our providers may process data in other countries. Where that happens, we rely on their contractual safeguards for transferring personal data.",
    ],
  },
  {
    title: "Your rights",
    paragraphs: [
      "Depending on where you live, you may have the right to access, correct, delete, restrict, or object to the processing of your data, or to request a copy of it. Contact us to exercise any of these rights.",
    ],
  },
  {
    title: "Children",
    paragraphs: [
      "Our services are for businesses. We do not knowingly collect personal information from children under 16.",
    ],
  },
  {
    title: "Changes to this policy",
    paragraphs: [
      "We may update this policy as our tools or services change. The date at the top shows the latest version, and material changes will be reflected on this page.",
    ],
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#07080a]">
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell max-w-[900px]">
          <p className="label mb-6">Legal</p>
          <h1 className="headline text-[clamp(2.2rem,6vw,4rem)] text-white">Privacy Policy</h1>
          <p className="mt-5 text-[15px] text-white/50">Last updated: December 14, 2026</p>
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-7 sm:p-10">
            <p className="text-[15px] leading-[1.9] text-[#b8b8bd]">
              This page explains how <span className="text-white">{brand.name}</span> (&quot;we&quot;, &quot;us&quot;) handles
              information on <span className="text-white">arch-labs.studio</span>. Questions or requests? Email{" "}
              <a className="text-[var(--accent)] underline" href={`mailto:${brand.email}`}>
                {brand.email}
              </a>
              .
            </p>

            {sections.map((section) => (
              <div key={section.title} className="mt-10">
                <h2 className="font-display text-xl font-semibold text-white">{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-[15px] leading-[1.9] text-[#b8b8bd]">
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-[15px] leading-[1.9] text-[#b8b8bd]">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.link ? (
                  <Link href={section.link.href} className="mt-3 inline-block text-[14px] text-[var(--accent)] hover:underline">
                    {section.link.label} →
                  </Link>
                ) : null}
              </div>
            ))}

            <div className="mt-12 border-t border-white/10 pt-6">
              <p className="text-[14px] text-white/50">
                Contact:{" "}
                <a href={`mailto:${brand.email}`} className="text-[var(--accent)] hover:underline">
                  {brand.email}
                </a>{" "}
                · {brand.location}
              </p>
              <Link href="/" className="mt-4 inline-block font-display text-sm text-[var(--accent)] hover:underline">
                ← Back to home
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
