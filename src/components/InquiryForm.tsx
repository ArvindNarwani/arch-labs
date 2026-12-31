"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import {
  BUDGET_OPTIONS,
  PROJECT_TYPE_OPTIONS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
  type InquiryErrors,
  type UtmFields,
} from "@/lib/inquiry";
import { brand } from "@/lib/data";
import { trackEvent } from "@/lib/analytics";
import TurnstileField from "@/components/TurnstileField";

const ease = [0.22, 1, 0.36, 1] as const;

type FormState = {
  name: string;
  email: string;
  company: string;
  phone: string;
  services: string[];
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
  consent: boolean;
};

const EMPTY: FormState = {
  name: "",
  email: "",
  company: "",
  phone: "",
  services: [],
  projectType: "",
  budget: "",
  timeline: "",
  message: "",
  consent: false,
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3.5 text-[15px] text-white placeholder:text-white/55 outline-none transition-colors focus:border-[var(--accent)]/50";

export default function InquiryForm({ defaultService }: { defaultService?: string }) {
  const [form, setForm] = useState<FormState>(() => ({
    ...EMPTY,
    services:
      defaultService && (SERVICE_OPTIONS as readonly string[]).includes(defaultService)
        ? [defaultService]
        : [],
  }));
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [captchaToken, setCaptchaToken] = useState("");
  const [meta, setMeta] = useState<{ utm: UtmFields; referrer: string; packageSlug: string }>({
    utm: {},
    referrer: "",
    packageSlug: "",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const utm: UtmFields = {};
    (["source", "medium", "campaign", "term", "content"] as const).forEach((key) => {
      const v = params.get(`utm_${key}`);
      if (v) utm[key] = v;
    });
    setMeta({
      utm,
      referrer: document.referrer || "",
      packageSlug: params.get("package") || "",
    });
  }, []);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const toggleService = (service: string) =>
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));

  const messageCount = useMemo(() => form.message.trim().length, [form.message]);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("sending");
    setError("");
    setErrors({});

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          source: "get-a-quote",
          referrer: meta.referrer,
          utm: meta.utm,
          packageSlug: meta.packageSlug,
          website: (document.getElementById("company-website") as HTMLInputElement | null)?.value || "",
          "cf-turnstile-response": captchaToken,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        errors?: InquiryErrors;
      };

      if (!response.ok) {
        setErrors(data.errors ?? {});
        throw new Error(data.error || "Could not send your inquiry. Please try WhatsApp or email.");
      }

      setStatus("sent");
      trackEvent("generate_lead", {
        form: "get-a-quote",
        services: form.services.join(", "),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease }}
        className="flex h-full min-h-[420px] flex-col items-start justify-center rounded-2xl border border-[var(--accent)]/25 bg-[var(--accent)]/[0.05] p-8 sm:p-10"
      >
        <CheckCircle2 className="h-10 w-10 text-[var(--accent)]" />
        <h2 className="mt-5 font-display text-2xl font-semibold text-white">
          Inquiry received.
        </h2>
        <p className="mt-3 max-w-[460px] text-[15px] leading-[1.8] text-[#b8b8bd]">
          Thanks{form.name ? `, ${form.name.split(" ")[0]}` : ""}. We&apos;ll reply
          within 24 hours with a clear next step.
        </p>
        <Link
          href="/process"
          className="mt-6 inline-flex items-center gap-2 font-display text-sm text-[var(--accent)] transition-all hover:gap-3"
        >
          See what happens next <ArrowUpRight className="h-4 w-4" />
        </Link>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" error={errors.name}>
          <input
            className={inputClass}
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="John Doe"
            autoComplete="name"
            required
          />
        </Field>
        <Field label="Email address" error={errors.email}>
          <input
            type="email"
            className={inputClass}
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="you@company.com"
            autoComplete="email"
            required
          />
        </Field>
        <Field label="Company (optional)" error={errors.company}>
          <input
            className={inputClass}
            value={form.company}
            onChange={(e) => set("company", e.target.value)}
            placeholder="Company or project name"
            autoComplete="organization"
          />
        </Field>
        <Field label="Phone / WhatsApp (optional)" error={errors.phone}>
          <input
            className={inputClass}
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="+92 300 0000000"
            autoComplete="tel"
          />
        </Field>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-3 font-display text-[12px] uppercase tracking-[0.12em] text-white/60">
          Services of interest
        </legend>
        <div className="flex flex-wrap gap-2.5">
          {SERVICE_OPTIONS.map((service) => {
            const active = form.services.includes(service);
            return (
              <button
                key={service}
                type="button"
                onClick={() => toggleService(service)}
                aria-pressed={active}
                className={
                  active
                    ? "rounded-full border border-[var(--accent)] bg-[var(--accent)] px-4 py-2 font-display text-[12px] font-semibold text-[#0a0a0a]"
                    : "rounded-full border border-white/15 px-4 py-2 font-display text-[12px] text-white/70 transition-colors hover:border-white/35 hover:text-white"
                }
              >
                {service}
              </button>
            );
          })}
        </div>
        {errors.services ? <ErrorText>{errors.services}</ErrorText> : null}
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        <Field label="Project type">
          <select className={inputClass} value={form.projectType} onChange={(e) => set("projectType", e.target.value)}>
            <option value="">Select…</option>
            {PROJECT_TYPE_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field label="Budget">
          <select className={inputClass} value={form.budget} onChange={(e) => set("budget", e.target.value)}>
            <option value="">Select…</option>
            {BUDGET_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field label="Timeline">
          <select className={inputClass} value={form.timeline} onChange={(e) => set("timeline", e.target.value)}>
            <option value="">Select…</option>
            {TIMELINE_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-6">
        <Field label="Project details" error={errors.message}>
          <textarea
            className={`${inputClass} resize-y leading-[1.7]`}
            rows={6}
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            placeholder="What are you building, what does success look like, and what timeline are you working with?"
            required
          />
          <p className="mt-2 text-right text-[11px] text-white/55">{messageCount} / 5000</p>
        </Field>
      </div>

      {/* Honeypot: hidden from people, visible to bots. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company website
          <input id="company-website" name="company-website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="mt-6 flex cursor-pointer items-start gap-3 text-[13px] leading-[1.7] text-white/55">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(e) => set("consent", e.target.checked)}
          className="mt-1 h-4 w-4 accent-[var(--accent)]"
          required
        />
        <span>
          I agree that Arch Labs may use my details to respond to this inquiry,
          as described in the{" "}
          <a href="/privacy" className="text-[var(--accent)] underline">
            Privacy Policy
          </a>
          .
        </span>
      </label>
      {errors.consent ? <ErrorText>{errors.consent}</ErrorText> : null}

      <TurnstileField onToken={setCaptchaToken} />
      {errors.captcha ? <ErrorText>{errors.captcha}</ErrorText> : null}

      {status === "error" ? (
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-red-400/25 bg-red-400/[0.06] px-4 py-3 text-[14px] text-red-100">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
          <span>
            {error}{" "}
            <a className="underline" href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </a>{" "}
            or email {brand.email}.
          </span>
        </div>
      ) : null}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[320px] text-[12px] leading-[1.7] text-white/55">
          We reply within 24 hours. No spam, no list signup.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn-primary justify-center disabled:opacity-70"
        >
          {status === "sending" ? "Sending…" : "Send inquiry"}
          <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-display text-[12px] uppercase tracking-[0.12em] text-white/60">
        {label}
      </span>
      {children}
      {error ? <ErrorText>{error}</ErrorText> : null}
    </label>
  );
}

function ErrorText({ children }: { children: React.ReactNode }) {
  return <span className="mt-2 block text-[12px] text-red-300">{children}</span>;
}
