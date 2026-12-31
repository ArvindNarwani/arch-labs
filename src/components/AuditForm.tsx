"use client";

import { useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import TurnstileField from "@/components/TurnstileField";

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3.5 text-[15px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-[var(--accent)]/50";

export default function AuditForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    setError("");

    const fd = new FormData(event.currentTarget);
    const website = String(fd.get("website") ?? "").trim();
    const focus = String(fd.get("focus") ?? "SEO & Performance");
    const notes = String(fd.get("message") ?? "").trim();

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(fd.get("name") ?? ""),
          email: String(fd.get("email") ?? ""),
          services: [focus],
          projectType: "Free site check",
          message: `Website: ${website}\n\nFocus: ${focus}\n\n${notes || "Please review the site and suggest what to fix first."}`,
          consent: fd.get("consent") === "on",
          source: "free-audit",
          referrer: typeof document !== "undefined" ? document.referrer : "",
          website: String(fd.get("company-website") ?? ""),
          "cf-turnstile-response": captchaToken,
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || "Could not send your request. Please try again.");
      }

      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-[var(--accent)]/25 bg-[var(--accent)]/[0.05] p-8">
        <CheckCircle2 className="h-9 w-9 text-[var(--accent)]" />
        <h2 className="mt-4 font-display text-xl font-semibold text-white">
          Request received.
        </h2>
        <p className="mt-2 text-[14px] leading-[1.8] text-[#b8b8bd]">
          We&apos;ll review the site and reply within 24 hours with a short,
          prioritized list. Nothing else needed from you.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.14em] text-white/55">
            Your name
          </span>
          <input name="name" required autoComplete="name" placeholder="John Doe" className={inputClass} />
        </label>
        <label className="block">
          <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.14em] text-white/55">
            Email
          </span>
          <input type="email" name="email" required autoComplete="email" placeholder="you@company.com" className={inputClass} />
        </label>
      </div>

      <label className="mt-4 block">
        <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.14em] text-white/55">
          Website URL
        </span>
        <input name="website" required placeholder="https://your-site.com" className={inputClass} />
      </label>

      <label className="mt-4 block">
        <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.14em] text-white/55">
          What should we focus on?
        </span>
        <select name="focus" className={inputClass} defaultValue="SEO & Performance">
          <option>SEO &amp; Performance</option>
          <option>Web Development</option>
          <option>Data Annotation</option>
        </select>
      </label>

      <label className="mt-4 block">
        <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.14em] text-white/55">
          Anything specific? (optional)
        </span>
        <textarea
          name="message"
          rows={3}
          placeholder="Slow on mobile, not showing on Google, new store…"
          className={`${inputClass} resize-y leading-[1.7]`}
        />
      </label>

      <div className="hidden" aria-hidden="true">
        <label>
          Company website
          <input name="company-website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="mt-4 flex cursor-pointer items-start gap-3 text-[12px] leading-[1.7] text-white/55">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-[var(--accent)]" />
        <span>
          I agree that Arch Labs may use my details to reply, as described in the{" "}
          <a href="/privacy" className="text-[var(--accent)] underline">Privacy Policy</a>.
        </span>
      </label>

      <TurnstileField onToken={setCaptchaToken} />

      {status === "error" ? (
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-red-400/25 bg-red-400/[0.06] px-4 py-3 text-[13px] text-red-100">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
          <span>{error}</span>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary mt-5 w-full justify-center disabled:opacity-70"
      >
        {status === "sending" ? "Sending…" : "Get my free check"}
        <ArrowRight className="h-4 w-4" />
      </button>
      <p className="mt-3 text-center text-[11px] text-white/35">
        No spam, no obligation. Reply within 24 hours.
      </p>
    </form>
  );
}
