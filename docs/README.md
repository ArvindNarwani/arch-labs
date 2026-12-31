# Arch Labs — Week 1 Baseline Pack

> **Status note (2026-12-31):** This is the historical Week 1 baseline pack. The public site, inquiry pipeline, solutions/blog, analytics/consent, and Supabase-backed portal are now built and live at `arch-labs.studio` / `portal.arch-labs.studio`. For current setup and env vars see `docs/ENVIRONMENT.md` and `NEXT-STEPS.md`.

**Status:** In progress  
**Date:** 12 December 2026  
**Owner:** Arvind Narwani  
**Source PRD:** Agency Website + Team Portal, v1.0 Draft (16 October 2026)  
**Live site:** https://arch-labs.studio (commit `3c41c70`)  
**Working decision:** Public-first, Must-only v1.0. Portal follows. Content model is defined before public completion so the portal can plug in without a rebuild.

## What this pack is

The PRD is a strong template but still contains placeholders (`[Agency Name]`, `[Your name]`, `yoursite.com`, `[amount]`, `[date]`, `[US or UK]`, `[annotation types]`). This pack turns it into an Arch Labs-specific baseline for Week 1.

It is the working source of truth for the next phase. Where a decision needs your sign-off, it is marked **TBD** or **Proposed**.

## Files

| File | Purpose |
|---|---|
| `PRD-BASELINE.md` | Arch Labs scope, decisions, phases, metrics, and open items |
| `CONTENT-MODEL.md` | Entities, fields, relationships, workflow, permissions |
| `ROUTE-MAP.md` | Current routes, target routes, redirects, SEO rules |
| `ADR-001-PORTAL-APPROACH.md` | Directus vs custom admin spike plan and decision |
| `RISK-REGISTER.md` | Risks, owners, triggers, mitigations |
| `WEEK-1-PLAN.md` | Day-by-day Week 1 execution plan and gate |
| `PROOF-CHECKLIST.md` | Case studies, testimonials, permissions, metrics |

## Decisions already locked

- Brand: **Arch Labs**. Motto: **Connect. Create. Conquer.** Pillars: **Build. Grow. Train.**
- Domain: **arch-labs.studio**. Portal: **portal.arch-labs.studio**. Staging: **staging.arch-labs.studio**.
- Stack for public site: Next.js 14 App Router, TypeScript, Tailwind, Vercel.
- Public site first; portal second.
- No invented metrics, clients, or testimonials.
- Keep the existing palette (`--accent: #c8f06a`) and display fonts.
- Keep the five-chapter Process story; add a specification layer and `/process` page.

## Decisions still needed

See `WEEK-1-PLAN.md` section “Decisions needed this week.” The critical ones are scope (Must-only vs Must+Should), portal approach after the spike, reviewer/backup, proof permissions, legal jurisdiction, and staffing/timeline.

## First code slice in this pass

- Added full process specification fields to `src/lib/data.ts`: duration, our actions, client actions, deliverables.
- Added `/process` page with the five-step detail, breadcrumbs JSON-LD, and CTAs.
- Added `/about`, `/security`, `/cookie-policy`, and `/contact` pages.
- Added a reusable `Breadcrumbs` component and used it on the new inner pages.
- Added site-wide `Organization` + `WebSite` JSON-LD in `src/app/layout.tsx`, plus page-level About/Contact/Process schema.
- Added the new routes to `src/app/sitemap.ts`.
- Added legal links to the footer and an `/about` link from the home About section.
- Added a “Full process” link from the home scroll story.

## Next code slice

1. `/get-a-quote` with the full quote fields and server-side persistence.
2. Inquiry pipeline: API route → database → email → portal inbox.
3. `/solutions` and `/blog` scaffolds.
4. Analytics/consent and event tracking.
5. Reusable per-page metadata helper and remaining JSON-LD types.

## Portal foundation

- `src/lib/portal/domain.ts` holds the pure rules: roles, lifecycle transitions, permissions, submission checklist.
- `npm test` runs the domain tests with Node's built-in test runner (Node 24 runs TypeScript natively).
- `supabase/migrations/0001_init.sql` is the draft schema, validated locally against PostgreSQL 19 (DDL, RLS reads, workflow triggers, proof-permission triggers).
- The migration is unverified against Supabase's exact extensions and auth schema until it is applied to a real project.

