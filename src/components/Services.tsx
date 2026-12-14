"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code2, LineChart, BrainCircuit } from "lucide-react";
import Link from "next/link";
import type { CmsService } from "@/lib/cms";

const icons = [Code2, LineChart, BrainCircuit];
const ease = [0.22, 1, 0.36, 1] as const;

export default function Services({ items }: { items: CmsService[] }) {
  return (
    <section id="services" className="section-pad relative bg-[#07080a]">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease }}
              className="label mb-6"
            >
              What we do
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.05, ease }}
              className="headline text-[clamp(2.2rem,5.5vw,4.5rem)] text-white"
            >
              Three pillars.
              <br />
              <span className="text-white/55">One standard of excellence.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="body-lg max-w-[560px] lg:justify-self-end"
          >
            Arch Labs is built around three specialties that modern businesses actually need â€”
            products that work, growth that compounds, and data that trains intelligence.
          </motion.p>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {items.map((s, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.75, delay: i * 0.12, ease }}
              >
              <Link href={`/services/${s.slug}`} className="group relative block h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.015] p-8 sm:p-9 transition-all duration-500 hover:border-[var(--accent)]/30 hover:-translate-y-1">
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--accent)]/0 blur-3xl transition-all duration-500 group-hover:bg-[var(--accent)]/10" />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.07] text-[var(--accent)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-display text-[12px] tracking-[0.2em] text-white/55">{String(i + 1).padStart(2, "0")}</span>
                </div>

                <p className="mt-10 font-display text-[11px] font-semibold tracking-[0.28em] text-[var(--accent)] uppercase">
                  {s.pillar}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-[1.7rem]">
                  {s.title}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.85] text-[#a8a8ad]">
                  {s.summary}
                </p>

                <ul className="mt-8 space-y-3">
                  {s.deliverables.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[14px] text-white/75">
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span className="leading-[1.7]">{p}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex items-center gap-2 font-display text-[13px] font-medium text-white/55 transition-colors duration-300 group-hover:text-[var(--accent)]">
                  <span>Explore service</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
