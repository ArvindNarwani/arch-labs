"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { brand, stats } from "@/lib/data";

const Scene3D = dynamic(() => import("./Scene3D"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 z-0">
      <div className="absolute right-[10%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[var(--accent)]/10 blur-[120px]" />
    </div>
  ),
});

const ease = [0.22, 1, 0.36, 1] as const;

const reveal = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.25 + i * 0.12, ease },
  }),
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-[#07080a] pt-28">
      {/* 3D scene */}
      <Scene3D />

      {/* grid texture */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "88px 88px",
          maskImage: "radial-gradient(ellipse 70% 70% at 50% 40%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 50% 40%, black 30%, transparent 100%)",
        }}
      />

      <div className="container-shell relative z-10 flex min-h-[calc(100svh-7rem)] flex-col justify-end pb-10 sm:pb-14">
        <div className="max-w-[980px] py-16 sm:py-20 lg:py-24">
          <motion.p
            custom={0}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="label mb-8"
          >
            A Software Studio by {brand.owner}
          </motion.p>

          <h1 className="headline text-[clamp(3rem,8.5vw,7.6rem)]">
            <span className="block overflow-hidden">
              <motion.span
                custom={1}
                variants={reveal}
                initial="hidden"
                animate="show"
                className="block text-white"
              >
                We build<span className="text-[var(--accent)]">.</span>
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                custom={2}
                variants={reveal}
                initial="hidden"
                animate="show"
                className="block text-white/35"
              >
                You grow<span className="text-[var(--accent)]">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            custom={3}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="mt-8 max-w-[620px] text-base leading-[1.9] text-[#b8b8bd] sm:text-lg"
          >
            <span className="text-white/90">Arch Labs</span> crafts high-performance web products,
            drives organic growth with SEO, and delivers precise data annotation for AI teams.
            Three specialties. One obsessed studio.
          </motion.p>

          <motion.div
            custom={4}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a href="#contact" className="btn-primary">
              Start a project <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Chat on WhatsApp
            </a>
            <Link href="/work" className="inline-flex items-center gap-2 font-display text-sm text-white/60 hover:text-white transition-colors ml-1">
              See our work <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            custom={5}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-display text-[11px] tracking-[0.22em] text-white/45 uppercase"
          >
            <span className="text-[var(--accent)]">Build</span>
            <span className="h-px w-6 bg-white/20" />
            <span className="text-[var(--accent)]">Grow</span>
            <span className="h-px w-6 bg-white/20" />
            <span className="text-[var(--accent)]">Train</span>
            <span className="ml-2 hidden sm:inline text-white/25 normal-case tracking-normal">&mdash; the Arch Labs way</span>
          </motion.div>
        </div>

        {/* bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="grid grid-cols-2 gap-px border-t border-white/10 pt-8 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="px-1 py-2 sm:px-4">
              <p className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {s.value}
                <span className="text-[var(--accent)]">{s.suffix}</span>
              </p>
              <p className="mt-2 text-[11px] tracking-[0.14em] text-white/45 uppercase">{s.label}</p>
            </div>
          ))}
        </motion.div>

        <a
          href="#services"
          className="absolute bottom-10 right-6 hidden lg:inline-flex items-center gap-3 font-display text-[11px] tracking-[0.25em] text-white/40 uppercase transition-colors hover:text-[var(--accent)]"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15">
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </span>
          Scroll
        </a>
      </div>
    </section>
  );
}
