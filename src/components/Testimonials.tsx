"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

type Item = { quote: string; name: string; role: string };

export default function Testimonials({ items }: { items: Item[] }) {
  return (
    <section className="section-pad bg-[#07080a]">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease }}
              className="label mb-6"
            >
              How we work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.05, ease }}
              className="headline text-[clamp(2.2rem,5.5vw,4.2rem)] text-white"
            >
              Built on
              <br />
              <span className="text-white/55">standards, not hype.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="body-lg max-w-[560px] lg:justify-self-end"
          >
            No fake hype. Just the standards we bring to every project â€” the same ones we used to ship real products like LifeInno.pk.
          </motion.p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {items.map((t, i) => (
            <motion.blockquote
              key={t.name + i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, delay: i * 0.1, ease }}
              className="relative flex h-full flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-8"
            >
              <Quote className="h-8 w-8 text-[var(--accent)]/50" />
              <p className="mt-6 flex-1 text-[15px] leading-[1.9] text-[#cfcfd3]">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-8 border-t border-white/10 pt-6">
                <p className="font-display text-sm font-semibold text-white">{t.name}</p>
                <p className="mt-1 text-[12px] tracking-wide text-white/55">{t.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
