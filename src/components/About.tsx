"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Shield, Zap, Sparkles } from "lucide-react";
import { brand } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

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

export default function About() {
  return (
    <section id="about" className="section-pad bg-[#0b0d10] overflow-hidden">
      <div className="container-shell">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          {/* Visual side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#111318]">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_30%,rgba(200,240,106,0.18),transparent_70%)]" />
              <div
                className="absolute inset-0 opacity-[0.12]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
                  backgroundSize: "56px 56px",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center p-10">
                <div className="relative w-full max-w-[360px]">
                  <div className="absolute -inset-8 rounded-full bg-[var(--accent)]/10 blur-3xl" />
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white p-8 shadow-2xl">
                    <Image
                      src="/arch-logo-crop.jpg"
                      alt="Arch Labs logo mark"
                      width={800}
                      height={1000}
                      className="h-auto w-full object-contain"
                      priority={false}
                    />
                  </div>
                </div>
              </div>
              {/* floating tag */}
              <div className="absolute bottom-6 left-6 right-6 glass rounded-xl p-5">
                <p className="font-display text-[10px] tracking-[0.25em] text-[var(--accent)] uppercase">The studio</p>
                <p className="mt-2 font-display text-lg font-semibold text-white">Arch Labs</p>
                <p className="mt-1 text-sm text-white/60">Connect. Create. Conquer.</p>
              </div>
            </div>
            {/* accent frame */}
            <div className="pointer-events-none absolute -right-4 -top-4 -z-0 h-32 w-32 rounded-2xl border border-[var(--accent)]/20" />
            <div className="pointer-events-none absolute -bottom-4 -left-4 -z-0 h-32 w-32 rounded-2xl border border-white/10" />
          </motion.div>

          {/* Content side */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease }}
              className="label mb-6"
            >
              About Arch Labs
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.05, ease }}
              className="headline text-[clamp(2rem,4.8vw,3.8rem)] text-white"
            >
              Small studio.
              <br />
              <span className="text-white/35">Serious craft.</span>
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="mt-8 space-y-5"
            >
              <p className="body-lg">
                Arch Labs is a specialized software studio founded by{" "}
                <span className="text-white">{brand.owner}</span> â€” a full-stack engineer who builds
                products that are fast, reliable, and built to last.
              </p>
              <p className="body-lg">
                We don&apos;t try to do everything. We do three things exceptionally well:{" "}
                <span className="text-white">build</span> powerful web products,{" "}
                <span className="text-white">grow</span> them with smart SEO, and{" "}
                <span className="text-white">train</span> AI systems with precise data annotation.
                That focus is our edge.
              </p>
              <p className="body-lg">
                When you work with Arch Labs, you work directly with the people building your product â€”
                clear communication, real ownership, and results you can measure.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.15, ease }}
              className="mt-10 space-y-5"
            >
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <div key={v.title} className="flex gap-4">
                    <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.06] text-[var(--accent)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-[15px] font-semibold text-white">{v.title}</h3>
                      <p className="mt-1 text-[14px] leading-[1.75] text-[#a8a8ad]">{v.text}</p>
                    </div>
                  </div>
                );
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="mt-10"
            >
              <a
                href={brand.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-display text-sm font-medium text-[var(--accent)] transition-all hover:gap-3"
              >
                Connect with Arvind on LinkedIn <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

