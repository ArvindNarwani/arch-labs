"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Github, Linkedin, Twitter, Send } from "lucide-react";
import { brand, faqs } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", service: "Web Development", budget: "", message: "" });

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    const subject = encodeURIComponent(`New project inquiry â€” ${form.service}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\nBudget: ${form.budget || "Not specified"}\n\nMessage:\n${form.message}`
    );
    // Real, no-backend fallback: opens the user's mail client addressed to Arch Labs.
    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`;
    setTimeout(() => setStatus("sent"), 600);
  };

  return (
    <section id="contact" className="section-pad bg-[#0b0d10]">
      <div className="container-shell">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease }}
              className="label mb-6"
            >
              Start a project
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.05, ease }}
              className="headline text-[clamp(2.2rem,5.5vw,4.2rem)] text-white"
            >
              Let&apos;s build
              <br />
              <span className="text-[var(--accent)]">something great.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="body-lg mt-6 max-w-[480px]"
            >
              Have an idea, a product to build, or a growth goal? Tell us about it. We&apos;ll get back
              within 24 hours with a clear next step.
            </motion.p>

            <div className="mt-10 space-y-5">
              <a href={`mailto:${brand.email}`} className="group flex items-center gap-4 text-white/80 hover:text-white transition-colors">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[var(--accent)]">
                  <Mail className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-display text-[11px] tracking-[0.2em] text-white/40 uppercase">Email</span>
                  <span className="mt-1 block text-[15px]">{brand.email}</span>
                </span>
              </a>
              <div className="flex items-center gap-4 text-white/80">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[var(--accent)]">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-display text-[11px] tracking-[0.2em] text-white/40 uppercase">Location</span>
                  <span className="mt-1 block text-[15px]">{brand.location}</span>
                </span>
              </div>
            </div>

            <div className="mt-10 flex items-center gap-3">
              <a href={brand.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all hover:border-[var(--accent)]/40 hover:text-[var(--accent)] hover:-translate-y-0.5">
                <Github className="h-4 w-4" />
              </a>
              <a href={brand.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all hover:border-[var(--accent)]/40 hover:text-[var(--accent)] hover:-translate-y-0.5">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href={brand.socials.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all hover:border-[var(--accent)]/40 hover:text-[var(--accent)] hover:-translate-y-0.5">
                <Twitter className="h-4 w-4" />
              </a>
            </div>

            {/* Mini FAQ */}
            <div className="mt-14 space-y-4">
              <p className="font-display text-[11px] font-semibold tracking-[0.25em] text-white/40 uppercase">Quick answers</p>
              {faqs.slice(0, 2).map((f) => (
                <details key={f.q} className="group rounded-xl border border-white/10 bg-white/[0.02] p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[15px] font-medium text-white/90">
                    {f.q}
                    <span className="text-[var(--accent)] transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-[14px] leading-[1.8] text-[#a8a8ad]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 sm:p-10"
          >
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" name="name" value={form.name} onChange={onChange} placeholder="John Doe" required />
                <Field label="Email address" name="email" type="email" value={form.email} onChange={onChange} placeholder="you@company.com" required />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block font-display text-[12px] tracking-[0.12em] text-white/60 uppercase">Service</span>
                  <select
                    name="service"
                    value={form.service}
                    onChange={onChange}
                    className="w-full rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3.5 text-[15px] text-white outline-none transition-colors focus:border-[var(--accent)]/50"
                  >
                    <option>Web Development</option>
                    <option>SEO & Performance</option>
                    <option>Data Annotation</option>
                    <option>Full Project (Build + Grow)</option>
                    <option>Other</option>
                  </select>
                </label>
                <Field label="Budget (optional)" name="budget" value={form.budget} onChange={onChange} placeholder="e.g. $2,000 - $5,000" />
              </div>
              <label className="block">
                <span className="mb-2 block font-display text-[12px] tracking-[0.12em] text-white/60 uppercase">Project details</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  required
                  rows={6}
                  placeholder="Tell us about your project, goals, and timeline..."
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3.5 text-[15px] leading-[1.7] text-white placeholder:text-white/25 outline-none transition-colors focus:border-[var(--accent)]/50"
                />
              </label>

              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[12px] leading-[1.7] text-white/35 max-w-[280px]">
                  This opens your email app with the details pre-filled. No data is stored on a server.
                </p>
                <button type="submit" className="btn-primary justify-center disabled:opacity-70" disabled={status === "sending"}>
                  {status === "sent" ? "Email ready" : status === "sending" ? "Opening..." : "Send inquiry"}
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>

            <div className="mt-8 flex items-center gap-3 rounded-xl border border-[var(--accent)]/15 bg-[var(--accent)]/[0.04] px-5 py-4">
              <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
              <p className="text-[13px] text-white/70">
                <span className="text-white">Available for new projects.</span> Based in Karachi, Pakistan, working worldwide.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-display text-[12px] tracking-[0.12em] text-white/60 uppercase">{label}</span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3.5 text-[15px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-[var(--accent)]/50"
      />
    </label>
  );
}


