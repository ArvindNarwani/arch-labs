import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const quickLinks = [
  { label: "Services", href: "/services", note: "Build, Grow, Train" },
  { label: "Solutions", href: "/solutions", note: "Fixed-scope packages" },
  { label: "Work", href: "/work", note: "Selected work" },
  { label: "Process", href: "/process", note: "How we deliver" },
  { label: "Blog", href: "/blog", note: "Field notes" },
  { label: "Contact", href: "/contact", note: "Start a project" },
];

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#07080a]">
      <Navbar />
      <section className="pt-32 pb-24 sm:pt-40">
        <div className="container-shell max-w-[860px]">
          <div className="text-center">
            <p className="label mb-6 justify-center before:hidden">
              <span className="inline-block h-px w-8 bg-[var(--accent)]" />
              404
              <span className="inline-block h-px w-8 bg-[var(--accent)]" />
            </p>
            <h1 className="headline text-[clamp(2.6rem,7vw,5rem)] text-white">
              This page
              <br />
              <span className="text-white/55">went off-grid.</span>
            </h1>
            <p className="body-lg mx-auto mt-6 max-w-[520px]">
              The page you&apos;re looking for doesn&apos;t exist or has moved.
              Let&apos;s get you back on track.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link href="/" className="btn-primary">
                Back to home
              </Link>
              <Link href="/get-a-quote" className="btn-outline">
                Get a quote
              </Link>
            </div>
          </div>

          <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 transition-colors hover:border-[var(--accent)]/30"
              >
                <span>
                  <span className="block font-display text-[14px] font-semibold text-white">
                    {link.label}
                  </span>
                  <span className="mt-0.5 block text-[12px] text-white/55">
                    {link.note}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-white/55 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
