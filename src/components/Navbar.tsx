"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { nav } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => { if (window.innerWidth >= 1280) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "bg-[#07080a]/80 backdrop-blur-xl border-b border-white/5 py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container-shell flex items-center justify-between gap-6">
        <Link href="/" className="relative z-10 flex items-center gap-3 group" aria-label="Arch Labs home">
          <div className="relative h-10 w-10 overflow-hidden rounded-md bg-white/95 p-0.5 ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-105">
            <Image src="/arch-logo.jpg" alt="Arch Labs logo" fill sizes="40px" className="object-contain" priority />
          </div>
          <div className="leading-none">
            <span className="block font-display text-[15px] font-semibold tracking-[0.18em] text-white uppercase">
              Arch <span className="text-[var(--accent)]">Labs</span>
            </span>
            <span className="mt-1 block text-[9px] tracking-[0.28em] text-white/45 uppercase">Software Studio</span>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-5 2xl:gap-7" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-display text-[13px] tracking-wide text-white/70 transition-colors duration-300 hover:text-[var(--accent)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden xl:flex items-center">
          <a href="/get-a-quote" className="btn-primary !px-6 !py-3 !text-[13px]">
            Get a quote <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <button
          className="relative z-10 inline-flex xl:hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        className={cn(
          "xl:hidden border-b border-white/5 bg-[#07080a]/95 backdrop-blur-xl transition-all duration-500 ease-out",
          open
            ? "max-h-[calc(100svh-72px)] overflow-y-auto opacity-100"
            : "max-h-0 overflow-hidden opacity-0 border-transparent"
        )}
      >
        <nav className="container-shell flex flex-col gap-1 py-5" aria-label="Mobile">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="group flex items-center justify-between border-b border-white/5 py-3.5 font-display text-lg text-white/85"
            >
              <span className="flex items-center gap-4">
                <span className="text-[11px] tracking-[0.2em] text-[var(--accent)]">0{i + 1}</span>
                {item.label}
              </span>
              <ArrowUpRight className="h-4 w-4 text-white/30 transition-all group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ))}
          <div className="mt-4">
            <a href="/get-a-quote" onClick={() => setOpen(false)} className="btn-primary w-full justify-center">
              Get a quote <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
