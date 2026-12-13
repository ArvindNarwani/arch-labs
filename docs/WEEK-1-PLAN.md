# Arch Labs — Week 1 Plan

**Date:** 12 December 2026  
**Goal:** Freeze scope (M1) with no placeholders, a chosen portal approach, a schema, a route/redirect map, a proof checklist, and a staffing plan.

## Day-by-day

| Day | Work | Owner | Output |
|---|---|---|---|
| **1** | 2-hour workshop: fill PRD placeholders, confirm name/domain/voice, assign Admin/Reviewer/backup, choose Must-only vs Must+Should | Owner | Decision log |
| **2** | Proof inventory: case studies, testimonials, permissions, metrics, logos, headshots; content gap list | Owner | `PROOF-CHECKLIST.md` filled |
| **3** | Technical spike: Directus on Postgres, auth/2FA, RLS, storage, version diff, approval queue; test 10 portal requirements | Implementation lead | Spike notes |
| **4** | Architecture decision: Directus vs custom admin; finalize data model; monorepo plan; staging/DNS; CI | Implementation lead | ADR-001 decided; schema approved |
| **5** | Keyword research kickoff; sitemap/redirect map; legal jurisdiction; analytics/consent; performance budget | Owner + SEO lead | SEO brief, `ROUTE-MAP.md` approved |
| **6** | Draft PRD v1.1, 12-week plan, RACI, risk register, acceptance criteria, launch checklist | Owner | Baseline pack |
| **7** | Review and sign-off M1; freeze scope; start Phase 1 | Owner | Signed M1 |

## Decisions needed this week

| # | Decision | Options | Recommendation | Needed by |
|---|---|---|---|---|
| 1 | Scope | Must-only / Must+Should | Must-only v1.0 | Day 1 |
| 2 | Portal approach | Directus / custom Next.js | Spike decides; lean custom | Day 4 |
| 3 | Reviewer + backup | Names | Assign before Week 2 | Day 1 |
| 4 | Proof set | Which 3 case studies / 3 testimonials | Permissioned only; anonymize otherwise | Day 2 |
| 5 | Legal jurisdiction | Pakistan only / EU+US visitors too | Decide with counsel | Day 5 |
| 6 | Staffing | 1.5–2 FTE / solo | Match the date to the capacity | Day 1 |
| 7 | Pricing display | Starting prices / quote-only | Starting prices for solutions | Day 5 |
| 8 | Launch date + content freeze | Dates | Freeze content 5 business days before launch | Day 6 |
| 9 | Qualified inquiry definition | Proposed in PRD-BASELINE §6 | Adopt proposed | Day 6 |
| 10 | Analytics | GA4 + Search Console / privacy-friendly | GA4 consent-gated + Search Console | Day 5 |

## Deliverables checklist

- [x] `docs/PRD-BASELINE.md`
- [x] `docs/CONTENT-MODEL.md`
- [x] `docs/ROUTE-MAP.md`
- [x] `docs/ADR-001-PORTAL-APPROACH.md`
- [x] `docs/RISK-REGISTER.md`
- [x] `docs/WEEK-1-PLAN.md`
- [x] `docs/PROOF-CHECKLIST.md`
- [ ] Owner sign-off on the 10 decisions
- [ ] Spike completed and ADR-001 status changed to Accepted
- [ ] PRD v1.1 baseline approved (M1)

## M1 exit criteria

M1 is complete when:

1. No placeholders remain in the PRD.
2. Scope is frozen (Must list agreed).
3. The portal approach is decided or the spike is scheduled.
4. The data model is reviewed.
5. Route/redirect map is approved.
6. Proof checklist has owners and dates.
7. Staffing and launch date are committed.
8. Owner signs off.

## Phase 1 start (after M1)

1. `/about` page.
2. `/contact` and `/get-a-quote` with server-side persistence.
3. `/security` and `/cookie-policy`.
4. Solutions data + `/solutions` and `/solutions/[slug]`.
5. Blog scaffold.
6. Reusable breadcrumbs and per-page JSON-LD.
7. Analytics + consent.
8. Proof content loaded.
