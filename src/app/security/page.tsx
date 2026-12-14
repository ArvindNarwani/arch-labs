import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileSignature, KeyRound, Lock, Server, TimerReset, Trash2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { brand } from "@/lib/data";

export const metadata: Metadata = {
  title: "Security & Confidentiality",
  description:
    "How Arch Labs handles client data for web development, SEO, and data annotation: NDAs, access control, secure workspaces, retention, and deletion on request.",
  alternates: { canonical: "/security" },
};

const practices = [
  {
    icon: FileSignature,
    title: "NDA on request",
    text: "We sign your NDA or provide ours before any sensitive material is shared. Scope, data types, and permitted use are agreed in writing.",
  },
  {
    icon: KeyRound,
    title: "Access control",
    text: "Project access is limited to the people working on it. Accounts are individual, invite-only, and protected with strong passwords and two-factor authentication where supported.",
  },
  {
    icon: Lock,
    title: "Secure workspace",
    text: "Client data stays in project-specific storage with private access. It is never used to train public models, reused for another client, or shared outside the delivery team.",
  },
  {
    icon: Server,
    title: "Data handling",
    text: "Data is transferred over encrypted connections and stored in access-controlled environments. Annotation work is reviewed under a multi-pass QA process without copying data beyond the agreed workspace.",
  },
  {
    icon: TimerReset,
    title: "Retention",
    text: "Project data is retained only as long as needed to deliver the work, honor the agreement, or meet legal requirements. Retention periods are documented per engagement.",
  },
  {
    icon: Trash2,
    title: "Deletion on request",
    text: "You can request deletion of your data at any time. We confirm in writing once copies are removed, subject to legal or contractual obligations.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Security & Confidentiality",
  url: "https://arch-labs.studio/security",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://arch-labs.studio" },
      { "@type": "ListItem", position: 2, name: "Security", item: "https://arch-labs.studio/security" },
    ],
  },
};

export default function SecurityPage() {
  return (
    <main className="min-h-screen bg-[#07080a]">
      <JsonLd data={schema} />
      <Navbar />
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell max-w-[960px]">
          <Breadcrumbs items={[{ label: "Security" }]} />
          <p className="label mb-6">Trust</p>
          <h1 className="headline text-[clamp(2.4rem,6vw,4.6rem)] text-white">
            Security &amp;
            <br />
            <span className="text-white/55">confidentiality.</span>
          </h1>
          <p className="body-lg mt-6 max-w-[720px]">
            Client data is the most sensitive part of the work we do. This page
            describes how Arch Labs handles it across web development, SEO, and
            data annotation engagements.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {practices.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-7"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.06] text-[var(--accent)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 font-display text-lg font-semibold text-white">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-[14px] leading-[1.8] text-[#a8a8ad]">
                    {p.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] p-8">
            <h2 className="font-display text-xl font-semibold text-white">
              What we ask of you
            </h2>
            <ul className="mt-4 space-y-3 text-[14px] leading-[1.8] text-[#b8b8bd]">
              <li>
                Share only the data needed for the work, and remove personal or
                regulated data that is not required.
              </li>
              <li>
                Tell us about any legal, contractual, or regulatory constraints
                before the project starts.
              </li>
              <li>
                Use your own project accounts where possible, and rotate
                credentials after the engagement.
              </li>
            </ul>
          </div>

          <div className="mt-8 rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.04] p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-xl font-semibold text-white">
                Need an NDA or a security questionnaire?
              </h2>
              <p className="mt-2 text-[14px] text-[#b8b8bd]">
                Email us and we&apos;ll send our standard NDA or complete yours.
              </p>
            </div>
            <a href={`mailto:${brand.email}`} className="btn-primary shrink-0">
              Contact us <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-[13px] text-white/55">
            <Link href="/privacy" className="hover:text-[var(--accent)]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[var(--accent)]">
              Terms of Service
            </Link>
            <Link href="/cookie-policy" className="hover:text-[var(--accent)]">
              Cookie Policy
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
