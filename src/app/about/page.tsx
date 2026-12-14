import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Twitter, Shield, Sparkles, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { brand } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Arch Labs is a specialized software studio founded by Arvind Narwani in Karachi, Pakistan. We build web products, grow them with SEO, and train AI with precise data annotation.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Arch Labs",
    description:
      "A specialized software studio building high-performance web products, driving SEO growth, and delivering precise data annotation.",
    url: "https://arch-labs.studio/about",
  },
};

const values = [
  {
    icon: Zap,
    title: "Performance-first",
    text: "Fast load times, clean code, and builds that score where it matters.",
  },
  {
    icon: Shield,
    title: "Reliable & secure",
    text: "Solid architecture, careful QA, and honest communication from start to ship.",
  },
  {
    icon: Sparkles,
    title: "Crafted, not templated",
    text: "Every project gets real attention â€” design, detail, and polish that stands out.",
  },
];

const principles = [
  {
    title: "Direct access",
    text: "You work with the engineer building your product. No account managers, no hand-offs.",
  },
  {
    title: "Honest scope",
    text: "We say what is included, what is not, and what it costs before the work starts.",
  },
  {
    title: "Measured results",
    text: "We set success metrics in week one and report against them, not against vibes.",
  },
  {
    title: "Clean handover",
    text: "Code, accounts, documentation, and training are yours. No lock-in.",
  },
];

const socials = [
  { href: brand.socials.github, label: "GitHub", Icon: Github },
  { href: brand.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: brand.socials.twitter, label: "Twitter", Icon: Twitter },
];

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Arch Labs",
  url: "https://arch-labs.studio/about",
  mainEntity: {
    "@type": "Organization",
    name: brand.name,
    founder: { "@type": "Person", name: brand.owner },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Karachi",
      addressCountry: "PK",
    },
  },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://arch-labs.studio" },
      { "@type": "ListItem", position: 2, name: "About", item: "https://arch-labs.studio/about" },
    ],
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#07080a]">
      <JsonLd data={aboutSchema} />
      <Navbar />

      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-shell">
          <Breadcrumbs items={[{ label: "About" }]} />
          <p className="label mb-6">About Arch Labs</p>
          <h1 className="headline max-w-[980px] text-[clamp(2.4rem,6vw,5rem)] text-white">
            Small studio.
            <br />
            <span className="text-white/55">Serious craft.</span>
          </h1>
          <p className="body-lg mt-6 max-w-[720px]">
            Arch Labs is a specialized software studio founded by{" "}
            <span className="text-white">{brand.owner}</span> in Karachi,
            Pakistan. We build web products, grow them with SEO, and train AI
            systems with precise data annotation.
          </p>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                Why we exist
              </h2>
              <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#b8b8bd]">
                <p>
                  Most software work fails on clarity, not code. Scope drifts,
                  decisions go undocumented, and the people who built the
                  product disappear after launch. We started Arch Labs to do
                  the opposite: small, senior, accountable.
                </p>
                <p>
                  We don&apos;t try to do everything. We do three things
                  exceptionally well: <span className="text-white">build</span>{" "}
                  powerful web products, <span className="text-white">grow</span>{" "}
                  them with smart SEO, and{" "}
                  <span className="text-white">train</span> AI systems with
                  precise data annotation. That focus is our edge.
                </p>
                <p>
                  When you work with Arch Labs, you work directly with the
                  people building your product â€” clear communication, real
                  ownership, and results you can measure.
                </p>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {principles.map((p) => (
                  <div
                    key={p.title}
                    className="rounded-xl border border-white/10 bg-[#0b0d10]/40 p-5"
                  >
                    <h3 className="font-display text-[14px] font-semibold text-white">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.75] text-[#a8a8ad]">
                      {p.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
                <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-white/55">
                  Founder
                </p>
                <h2 className="mt-4 font-display text-2xl font-semibold text-white">
                  {brand.owner}
                </h2>
                <p className="mt-1 text-[13px] text-[var(--accent)]">
                  {brand.role}
                </p>
                <p className="mt-4 text-[14px] leading-[1.8] text-[#a8a8ad]">
                  Full-stack engineer working across product, performance, and
                  data. Based in Karachi, working worldwide.
                </p>
                <div className="mt-6 flex gap-3">
                  {socials.map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/55 transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
                <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-white/55">
                  What we stand for
                </p>
                <div className="mt-5 space-y-5">
                  {values.map((v) => {
                    const Icon = v.icon;
                    return (
                      <div key={v.title} className="flex gap-3.5">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent)]/20 bg-[var(--accent)]/[0.06] text-[var(--accent)]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="font-display text-[14px] font-semibold text-white">
                            {v.title}
                          </h3>
                          <p className="mt-1 text-[13px] leading-[1.7] text-[#a8a8ad]">
                            {v.text}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.04] p-8">
                <h2 className="font-display text-xl font-semibold text-white">
                  Work with us
                </h2>
                <p className="mt-2 text-[14px] leading-[1.8] text-[#b8b8bd]">
                  Tell us what you&apos;re building. We&apos;ll reply within 24
                  hours with a clear next step.
                </p>
                <Link
                  href="/#contact"
                  className="btn-primary mt-6 !px-6 !py-3 !text-[13px]"
                >
                  Start a project <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
