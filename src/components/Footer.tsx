import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Github, Linkedin, Twitter } from "lucide-react";
import { brand, nav } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07080a]">
      {/* Big CTA */}
      <div className="container-shell py-16 sm:py-20">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="label mb-6">Ready when you are</p>
            <h2 className="headline text-[clamp(2.4rem,6vw,5rem)] text-white">
              Let&apos;s make it
              <br />
              <span className="text-[var(--accent)]">real.</span>
            </h2>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <a href={`mailto:${brand.email}`} className="group inline-flex items-center gap-4">
              <span className="font-display text-lg text-white/70 transition-colors group-hover:text-white sm:text-xl">
                {brand.email}
              </span>
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--accent)]/40 text-[var(--accent)] transition-all duration-300 group-hover:bg-[var(--accent)] group-hover:text-[#0a0a0a] group-hover:-translate-y-1 group-hover:-rotate-12">
                <ArrowUpRight className="h-6 w-6" />
              </span>
            </a>
            <div className="flex flex-wrap gap-3">
              <a href="/get-a-quote" className="btn-outline !px-5 !py-3 !text-[12px]">Get a quote</a>
              <a href="/audit" className="inline-flex items-center gap-2 px-2 py-3 font-display text-[12px] text-white/50 transition-colors hover:text-[var(--accent)]">
                or a free site check <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="grid gap-12 pt-12 md:grid-cols-2 lg:grid-cols-[1.2fr_0.6fr_0.6fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-md bg-white/95 p-0.5 ring-1 ring-white/20">
                <Image src="/arch-logo.jpg" alt="Arch Labs logo" fill sizes="40px" className="object-contain" />
              </div>
              <div className="leading-none">
                <span className="block font-display text-[15px] font-semibold tracking-[0.18em] text-white uppercase">
                  Arch <span className="text-[var(--accent)]">Labs</span>
                </span>
                <span className="mt-1 block text-[9px] tracking-[0.28em] text-white/55 uppercase">Software Studio</span>
              </div>
            </div>
            <p className="mt-6 max-w-[340px] text-[14px] leading-[1.9] text-[#a1a1a6]">
              A specialized software studio building high-performance web products, driving SEO growth, and delivering precise data annotation for AI.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Social href={brand.socials.github} label="GitHub"><Github className="h-4 w-4" /></Social>
              <Social href={brand.socials.linkedin} label="LinkedIn"><Linkedin className="h-4 w-4" /></Social>
              <Social href={brand.socials.twitter} label="Twitter"><Twitter className="h-4 w-4" /></Social>
            </div>
          </div>

          <div>
            <p className="font-display text-[11px] font-semibold tracking-[0.22em] text-white/55 uppercase">Navigate</p>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-[14px] text-white/65 transition-colors hover:text-[var(--accent)]">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-[11px] font-semibold tracking-[0.22em] text-white/55 uppercase">Services</p>
            <ul className="mt-5 space-y-3 text-[14px] text-white/65">
              <li><Link href="/services/web-development" className="transition-colors hover:text-[var(--accent)]">Web Development</Link></li>
              <li><Link href="/services/seo" className="transition-colors hover:text-[var(--accent)]">SEO &amp; Performance</Link></li>
              <li><Link href="/services/data-annotation" className="transition-colors hover:text-[var(--accent)]">Data Annotation</Link></li>
              <li><Link href="/services/web-development" className="transition-colors hover:text-[var(--accent)]">WordPress &amp; WooCommerce</Link></li>
              <li><Link href="/services/web-development" className="transition-colors hover:text-[var(--accent)]">Custom Web Apps</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-display text-[11px] font-semibold tracking-[0.22em] text-white/55 uppercase">Contact</p>
            <ul className="mt-5 space-y-3 text-[14px] text-white/65">
              <li>
                <a href={`mailto:${brand.email}`} className="transition-colors hover:text-[var(--accent)] break-words">
                  {brand.email}
                </a>
              </li>
              <li>
                <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)] transition-colors">
                  WhatsApp: {brand.phone}
                </a>
              </li>
              <li>{brand.location}</li>
              <li className="pt-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/[0.05] px-3 py-1.5 text-[12px] text-[var(--accent)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  Available for projects
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-white/55">
          © {new Date().getFullYear()} {brand.name}. Crafted by {brand.owner}.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-white/55">
            <Link href="/privacy" className="transition-colors hover:text-[var(--accent)]">Privacy</Link>
            <Link href="/terms" className="transition-colors hover:text-[var(--accent)]">Terms</Link>
            <Link href="/security" className="transition-colors hover:text-[var(--accent)]">Security</Link>
            <Link href="/cookie-policy" className="transition-colors hover:text-[var(--accent)]">Cookies</Link>
            <a href="/rss.xml" className="transition-colors hover:text-[var(--accent)]">RSS</a>
            <a href="/portal" className="transition-colors hover:text-[var(--accent)]">Team login</a>
          </div>
          <p className="font-display text-[11px] tracking-[0.2em] text-white/55 uppercase">
            Build <span className="text-[var(--accent)]">•</span> Grow <span className="text-[var(--accent)]">•</span> Train
          </p>
        </div>
      </div>
    </footer>
  );
}

function Social({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/55 transition-all hover:border-[var(--accent)]/40 hover:text-[var(--accent)] hover:-translate-y-0.5"
    >
      {children}
    </a>
  );
}
