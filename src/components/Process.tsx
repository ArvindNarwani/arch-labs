"use client";

import { motion } from "framer-motion";
import { process } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Process() {
  return (
    <section id="process" className="section-pad bg-[#07080a]">
      <div className="container-shell">
        <div className="mx-auto max-w-[760px] text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
            className="label mb-6 justify-center before:hidden"
          >
            <span className="inline-block h-px w-8 bg-[var(--accent)]" />
            How we work
            <span className="inline-block h-px w-8 bg-[var(--accent)]" />
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.05, ease }}
            className="headline text-[clamp(2.2rem,5.5vw,4.5rem)] text-white"
          >
            A clear process.
            <br />
            <span className="text-white/35">No chaos, no surprises.</span>
          </motion.h2>
                    <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="body-lg mx-auto mt-6 max-w-[600px]"
          >
            From first call to launch day — you always know what’s happening, what’s next, and what you’re getting.
          </motion.p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {process.map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease }}
              className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-7"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-display text-3xl font-semibold text-[var(--accent)]/90">{p.step}</span>
                <span className="h-px flex-1 bg-gradient-to-r from-[var(--accent)]/40 to-transparent" />
              </div>
              <h3 className="mt-8 font-display text-xl font-semibold tracking-tight text-white">{p.title}</h3>
              <p className="mt-3 text-[14px] leading-[1.85] text-[#a8a8ad]">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
