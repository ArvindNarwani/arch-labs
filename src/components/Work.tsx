"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { CmsProject } from "@/lib/cms";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Work({ items }: { items: CmsProject[] }) {
  return (
    <section id="work" className="section-pad bg-[#0b0d10]">
      <div className="container-shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease }}
              className="label mb-6"
            >
              Selected work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.05, ease }}
              className="headline text-[clamp(2.2rem,5.5vw,4.5rem)] text-white"
            >
              Built to perform.
              <br />
              <span className="text-white/55">Designed to be remembered.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="max-w-[420px] body-lg"
          >
            Real projects, real outcomes. A glimpse of how Arch Labs turns ideas into fast, polished digital products.
          </motion.p>
        </div>

        <div className="mt-16 space-y-6">
          {items.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.08, ease }}
              className="group grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] lg:grid-cols-[1.1fr_0.9fr]"
            >
              <Link href={`/work/${p.slug}`} className="relative min-h-[280px] overflow-hidden sm:min-h-[380px] block">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d10]/70 via-transparent to-transparent lg:bg-gradient-to-r" />
                <div className="absolute left-6 top-6">
                  <span className="inline-flex rounded-full border border-white/15 bg-black/30 px-4 py-2 font-display text-[10px] tracking-[0.2em] text-white/85 uppercase backdrop-blur-md">
                    {p.category}
                  </span>
                </div>
              </Link>

              <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                <p className="font-display text-[11px] tracking-[0.25em] text-[var(--accent)] uppercase">
                  {p.outcome}
                </p>
                <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  <Link href={`/work/${p.slug}`} className="hover:text-[var(--accent)] transition-colors">{p.name}</Link>
                </h3>
                <p className="mt-5 text-[15px] leading-[1.9] text-[#a8a8ad]">
                  {p.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 px-4 py-2 font-display text-[11px] tracking-wide text-white/65"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-10 flex items-center gap-4 font-display text-sm text-white/55">
                  <span className="flex items-center gap-2">
                    <span className="h-px w-8 bg-[var(--accent)]/60" />
                    <span>Delivered by Arch Labs</span>
                  </span>
                  <Link href={`/work/${p.slug}`} className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline">
                    Project <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-white/60 hover:text-white transition-colors">
                      Visit site <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
