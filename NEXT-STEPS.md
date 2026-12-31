# Arch Labs - Next Steps (CEO Handoff)

**Owner:** Arvind Narwani  
**Brand:** Arch Labs - *Connect. Create. Conquer.*  
**Date:** 2026-12-11 (updated 2026-12-31)  
**Project (source):** `C:\Users\Arvind Narwani\OneDrive\Documents\Default Project\arch-labs`  
**Build-verified mirror (has node_modules + passed build):** `C:\Users\Arvind Narwani\AppData\Local\Temp\opencode\arch-work`

> Direction (CEO decision): Ship the **3D-animated public site to launch-ready quality first** (credibility + leads + SEO). Build the **Portal (PRD Option B)** as Sprint 3 on the same foundation. Do **not** add the portal before the public site captures leads reliably.

---

## Live status (verified 2026-12-31)

- **Public site:** live at `https://arch-labs.studio` — all public pages, legal pages, sitemap/robots/RSS/llms.txt return 200.
- **Portal:** live at `https://arch-labs.studio/portal` and `https://portal.arch-labs.studio` — Supabase Auth, invite-only profiles, RBAC, 2FA enforcement, `noindex`, and protected routes verified.
- **Backend:** Supabase migrations `0001`–`0005` (RLS on every table), `/api/inquiry` with validation/honeypot/rate limit/Cloudflare Turnstile (when configured)/Supabase persistence/Resend + Formspree delivery, server actions for content workflow, inquiries, leads, reports, users, and security.
- **Security:** CSP + HSTS + framing/sniffing/referrer/permissions headers; `robots.txt` disallows `/api/`, `/portal`, `/staging`.
- **Tests:** 26/26 domain unit tests pass (`node --test "src/**/*.test.ts"`); Playwright E2E scripts in `tests/e2e/` require Supabase credentials in `.env.local`.
- **Still open:** real permissioned case studies/testimonials (`docs/PROOF-CHECKLIST.md`), provisioning Turnstile keys for production, and measuring Lighthouse/CWV on the live site.

---

## 0) Current status (what's done)

- [x] Next.js 14 (App Router, TypeScript, Tailwind) scaffolded.
- [x] Premium 3D hero (Three.js / React Three Fiber / Drei) + Framer Motion + Lenis smooth scroll.
- [x] Full landing page: Navbar, Hero, Marquee, Services (Build/Grow/Train), Selected Work, Process, About, Testimonials, Contact, Footer.
- [x] Real brand/content: Arch Labs, Arvind Narwani, `info@arch-labs.studio`, Karachi, Pakistan * Working worldwide, socials (GitHub/LinkedIn/Twitter).
- [x] Tagline locked to logo: **Connect. Create. Conquer.** (motto) - pillars remain **Build / Grow / Train** (services).
- [x] Logo assets prepared in `public/` (original + cropped/white/icon variants).
- [x] Production build passes (`next build` green, `/` static). Lint fix applied (`Contact.tsx`).
- [x] Multi-page public site, real lead capture, SEO/legal/analytics, portal/backend — built and live at `arch-labs.studio` (see "Live status" above).

**Known issues to keep in mind**
- OneDrive can corrupt/lock `node_modules`. Install/build/run from a **local** folder (the mirror) or a repo outside OneDrive.
- Work/testimonials include representative/placeholder value statements, not named client proof — replace with real, permissioned proof (`docs/PROOF-CHECKLIST.md`).
- On this Windows machine `npm.ps1` is blocked by PowerShell execution policy; use `npm.cmd` or `node "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js"`.

---

## 1) How to run (local)

> Use **PowerShell** (not CMD). The ready-to-run mirror already has deps installed.

```powershell
# Run the verified mirror (fastest)
cd "C:\Users\Arvind Narwani\AppData\Local\Temp\opencode\arch-work"
npm run dev
# open http://localhost:3000
```

Fresh copy from source (PowerShell):
```powershell
Copy-Item -Recurse -Force "C:\Users\Arvind Narwani\OneDrive\Documents\Default Project\arch-labs" "$env:TEMP\opencode\arch-labs-run"
cd "$env:TEMP\opencode\arch-labs-run"
npm install --legacy-peer-deps
npm run dev
```

Build check:
```powershell
npm run build
```

---

## 2) Sprint 1 - Public site "Launch-Ready" (DO THESE FIRST)

Goal: a credible, conversion-ready site on a real domain that actually captures leads.

### A. Brand & content (you provide / confirm)
- [ ] Confirm final tagline is **Connect. Create. Conquer.** everywhere (matches logo). [x] (locked; change only if logo differs)
- [ ] Confirm domain (replace `archlabs.studio` placeholder) and set canonical/metadata base URL.
- [ ] Provide **2-3 real case studies** (project, problem, what we did, outcome). Use real numbers only if true; otherwise use honest qualitative outcomes. Include screenshots/images + permission to show names.
- [ ] Provide **2-3 real testimonials** (name, role/company, quote, permission). Remove placeholders until real.
- [ ] Provide final About bio/headshot (optional) and any certifications/tools/partners to show.
- [ ] Confirm services copy for: Web Development, SEO & Performance, Data Annotation (scope, deliverables, "who it's for").
- [ ] Provide business details for footer/legal: legal name, address (Karachi), phone/WhatsApp (optional), working hours.

### B. Pages/routes to build (Next.js App Router)
- [ ] `/services` (hub) + `/services/web-development`, `/services/seo`, `/services/data-annotation` (detail pages, clear CTA).
- [ ] `/work` (case studies list) + `/work/[slug]` (detail: challenge/solution/result/stack).
- [ ] `/about` (studio story, values, "Connect. Create. Conquer.", founder).
- [ ] `/contact` (real form) and `/get-a-quote` (scoped brief form).
- [ ] `/privacy-policy`, `/terms`, `/security` (data handling/NDA/confidentiality for annotation).
- [ ] Custom `not-found` page (on-brand).

### C. Lead capture (real, not mailto)
- [ ] Replace mailto with a real submission flow: server action or API route -> store inquiry -> send notification email.
- [ ] Fields: name, email, company, service, budget, message, source/UTM, timestamp.
- [x] Spam protection: honeypot + rate limit + Cloudflare Turnstile (`src/lib/turnstile.ts`, `src/components/TurnstileField.tsx`; enable by setting `TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` in Vercel).
- [ ] Success/failure states + basic validation (and "reply within 24h" promise).
- [ ] (Sprint 2) persist to DB (Postgres/Supabase) so portal can read it later.

### D. SEO & trust
- [ ] Per-page metadata (title/description/OG) + canonical URLs.
- [ ] `sitemap.xml` + `robots.txt` (allow public; disallow future `/portal` & staging).
- [ ] JSON-LD: Organization, WebSite, Service, (and FAQ/Article when pages exist).
- [ ] Open Graph image (branded) and favicon/app icons set.
- [ ] Real copy pass: no invented metrics/clients; clear CTAs.

### E. Quality & performance (must pass before launch)
- [ ] Lighthouse (mobile) >= 90 on key pages; Core Web Vitals in green.
- [ ] 3D hero performance: keep lazy-loaded; reduce/downgrade on low-end/mobile; respect `prefers-reduced-motion`.
- [ ] Accessibility: keyboard nav, focus states, contrast, semantic headings, alt text, form labels/errors.
- [ ] Cross-browser/device smoke (Chrome/Edge/Safari, mobile widths).
- [ ] Basic security headers (CSP where safe), no secrets in client.

### F. Deploy
- [ ] Move repo out of OneDrive to a normal path (e.g. `C:\dev\arch-labs`) and init git.
- [ ] Push to GitHub; deploy to **Vercel** (recommended for Next.js).
- [ ] Connect real domain + HTTPS; set env vars; verify OG/sitemap/robots live.

**Sprint 1 definition of done:** real domain live, 3D hero smooth on mobile, 3 service pages + contact/quote working (leads stored + email received), legal pages up, sitemap/robots/schema in place, Lighthouse >= 90 mobile on home + a service page.

---

## 3) Sprint 2 - SEO, proof & polish

- [ ] Case-study detail pages with real visuals/metrics (permissioned/anonymized as needed).
- [ ] `/process` and `/security` pages (NDA, data handling, confidentiality) - important for data-annotation trust.
- [ ] Analytics: GA4 (or privacy-friendly) + consent banner; track CTA clicks + form submits.
- [ ] Performance hardening (image optimization, font loading, bundle trim) to lock CWV.
- [ ] Blog/resources scaffold (optional, for SEO) with MDX/CMS-ready structure.
- [ ] Error monitoring (Sentry) + uptime check.

---

## 4) Sprint 3 - Portal MVP (per PRD, Option B) — delivered / live

> Build on a shared backend. Public site stays static/fast; portal is app-like and auth-gated. Implemented with Next.js + Supabase (Auth/Postgres/Storage) and live at `https://arch-labs.studio/portal` and `https://portal.arch-labs.studio`. See `docs/ADR-001-PORTAL-APPROACH.md`, `docs/ENVIRONMENT.md`, and `tests/e2e/README.md`.

- [ ] **Backend foundation:** Postgres (Supabase/Neon) + Prisma/Drizzle, S3-compatible storage, transactional email (Resend/Postmark).
- [ ] **Auth/RBAC:** invite-only, roles (Admin/Reviewer/Member), 2FA for Admin/Reviewer, session rules (per PRD).
- [ ] **Content workflow:** Draft -> In Review -> Approved -> Published; version history + diff + restore; publish/unpublish; audit log.
- [ ] **Inquiries inbox:** list/detail/status/notes, email notify, export.
- [ ] **Reports library:** upload + metadata + status (Submitted/Under Review/Approved) + signed download links (never public).
- [ ] **Site settings:** brand/contact/SEO defaults; portal `noindex` + robots disallow + protected routes.
- [ ] **Revalidation hook:** publishing refreshes the public site (ISR/webhook).

Portal MVP definition of done: an admin can log in, edit a service/case study, submit for review, approve & publish, see it live on the public site; inquiries land in the inbox; reports upload with signed access; every action audited.

---

## 5) Decisions locked (so we don't re-litigate)

- Brand: **Arch Labs** (owner **Arvind Narwani**). Motto: **Connect. Create. Conquer.** Pillars: **Build. Grow. Train.**
- Contact: **info@arch-labs.studio** * **Karachi, Pakistan * Working worldwide**.
- 3D scope: **public site hero (premium)**; portal stays clean/fast.
- Priority: **public launch-ready -> then portal MVP**.
- Stack: Next.js + TS + Tailwind + R3F/Three + Framer Motion (public). Portal/backend: Postgres + auth + storage + email (Sprint 3).
- No invented metrics/clients/testimonials. Real proof only.

## 6) Open inputs needed from Arvind

- [ ] Exact live domain.
- [ ] Real case studies (2-3) + images + permissions.
- [ ] Real testimonials (2-3) + permissions.
- [ ] Phone/WhatsApp (if you want shown) + legal business name.
- [ ] Final service/pricing-model wording (and whether to show pricing ranges).
- [ ] Confirm: keep pillar wording "Build/Grow/Train" alongside motto "Connect. Create. Conquer." (recommended: YES).

---

*This file is the single source of truth for "what's next." Update the checkboxes as you go.*