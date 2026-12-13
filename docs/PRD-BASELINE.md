# Arch Labs — PRD Baseline (v1.1 Working Draft)

**Date:** 12 December 2026  
**Owner:** Arvind Narwani  
**Status:** Working baseline — owner sign-off required  
**Source:** Agency Website + Team Portal PRD v1.0 Draft, 16 October 2026

## 1. Product

Two interfaces, one shared backend:

| Layer | Address | Audience | Access | Purpose |
|---|---|---|---|---|
| Public site | `arch-labs.studio` | Prospects, clients | Open | Present services, prove results, collect inquiries |
| Team portal | `portal.arch-labs.studio` | Admin, Reviewer, Team Member | Invite-only login | Manage content, approve publication, store reports, handle inquiries, audit changes |

No client accounts in v1. No public sign-up.

## 2. Scope decision

**Proposed v1.0 scope: all Must requirements + low-cost Should items.** Remaining Should items move to v1.1. This follows the PRD’s own risk rule: when time slips, drop Should items first.

| Scope | Include | Defer |
|---|---|---|
| Public site | Core routes, services, solutions, case studies, process, about/team, blog, contact, quote, security, legal, SEO, analytics, consent | Dark mode, blog search, newsletter, careers, live chat, multi-language |
| Portal | Auth, RBAC, 2FA, audit, content types, editor, media, workflow, versions/diff, preview, reports, inquiries, users, dashboard, settings, notifications | Client login, invoicing, time tracking, custom permission sets, SSO |
| Platform | PostgreSQL, storage, email, backups, staging, monitoring, CI | Public API, mobile app, annotation tooling |

## 3. Decisions

| ID | Decision | Status |
|---|---|---|
| D-01 | Public site and portal on separate addresses, shared backend/database | Accepted |
| D-02 | “Products” means services, solution packages, and case studies; no e-commerce in v1 | Accepted |
| D-03 | Positioning: small specialized agency, “we” voice, three pillars Build/Grow/Train | Accepted |
| D-04 | Only internal staff log in; no client accounts in v1 | Accepted |
| D-05 | Content reaches the public site only after approval | Accepted |
| D-06 | Public-first delivery; portal is Sprint 3 | Accepted |
| D-07 | Keep the existing brand palette and fonts; no rebrand | Accepted |
| D-08 | Keep `/work` and `/privacy` URLs; “case studies” is the label, not a URL change | Proposed |
| D-09 | Must-only v1.0; Should items to v1.1 | Proposed — owner sign-off |
| D-10 | Portal approach: Directus vs custom admin | Pending 2-day spike |
| D-11 | Reviewer and backup reviewer | TBD |
| D-12 | Legal jurisdiction and privacy law | TBD |
| D-13 | Show starting prices for solutions, quote-only for custom | Proposed |
| D-14 | Reports are internal only in v1 | Proposed |
| D-15 | All content reviewed before publication in v1 | Proposed |

## 4. Public site scope

Target routes:

- `/` — home
- `/services`, `/services/web-development`, `/services/seo`, `/services/data-annotation`
- `/solutions`, `/solutions/[slug]`
- `/work`, `/work/[slug]` (case studies)
- `/process`
- `/about`
- `/blog`, `/blog/[slug]`, `/blog/category/[slug]`
- `/contact`
- `/get-a-quote`
- `/security`
- `/privacy`, `/terms`, `/cookie-policy`
- `/404`, `/sitemap.xml`, `/robots.txt`, `/rss.xml`

Must-have content:

- Home: outcome-led hero, three pillars, proof bar with real numbers, featured case studies with metrics, process summary, testimonials, final CTA.
- Services: shared template with who it is for, approach, deliverables, tools, pricing model, related case studies, FAQ, CTA.
- Solutions: 6 packages (2 per service), inclusions, timeline, pricing model, expected outcomes, FAQ, “request this package.”
- Case studies: challenge, solution, process, results with metrics, tools, timeline, testimonial, visuals, related services. Permission field required before a named case study can be approved.
- Process: five steps with duration, our actions, client actions, deliverables.
- About: company story, mission, values, team. Founder-led if the team is one person; do not invent a team.
- Blog: paginated listing, categories/tags, post page with author, dates, reading time, TOC, related posts, share links, CTA.
- Contact: form, email, phone, location, hours, response time.
- Quote: name, email, company, phone, services, project type, budget, timeline, description, source, consent.
- Security: NDA process, access control, data handling, retention, deletion.
- Legal: privacy, terms, cookie policy.
- SEO: unique metadata, canonicals, JSON-LD, breadcrumbs, OG images, sitemap, RSS, noindex controls.

## 5. Portal scope

Modules:

1. **Auth** — email/password, invite-only, 12+ char passwords, breach check, 2FA for Admin/Reviewer, reset, session expiry, lockout, login audit.
2. **Users and roles** — invite, resend/revoke, change role, deactivate (never delete), revoke sessions.
3. **Dashboard** — pending approvals, my drafts, recent changes, new inquiries, reports awaiting review, published counts, median approval time.
4. **Content** — Service, Solution, Case Study, Blog Post, Team Member, Testimonial, FAQ, Static Page, Site Settings.
5. **Editor** — rich text, autosave, media, alt text, slug/redirect, SEO fields, preview, categories/tags, pre-submit checklist.
6. **Workflow** — Draft → In Review → Approved → Published; unpublish/archive; scheduled publishing (Should).
7. **Versions** — every save is a version with author, timestamp, change note; side-by-side diff; restore creates a new version.
8. **Reports** — upload, metadata, status, review queue, signed download. Never public.
9. **Inquiries** — list/detail, status, notes, email notification, CSV export (Should).
10. **Audit** — append-only log of logins, content changes, approvals, publishes, user changes.
11. **Settings** — brand, contact, SEO defaults, maintenance mode (Should), notification recipients.

## 6. Success metrics

| Metric | Target | When |
|---|---|---|
| Qualified inquiries | 10+ per month | Month 3 after launch |
| Inquiry conversion | 2%+ of service-page visitors | Month 3 |
| Organic rankings | 3–5 target keywords on page 1 | Month 6 |
| Lighthouse mobile | 90+ every template | Launch |
| Core Web Vitals | LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 (p75) | Launch + 28 days |
| Portal adoption | 100% of content changes and reports | Month 1 |
| Approval turnaround | Median under 24 hours | Monthly |
| Trust content | 3+ case studies, 3+ testimonials | Launch |
| Uptime | 99.9% | Monthly |
| Security | 0 open critical/high vulnerabilities | Launch |

Define **qualified inquiry** before launch. Proposed: a real project with a named decision-maker, a budget/timeline that fits our range, and a service we offer.

## 7. Non-goals for v1

Online payments/e-commerce, client login, invoicing, time tracking, live chat, multi-language, mobile app, AI chatbot, annotation tooling, newsletter automation, public API.

## 8. Delivery phases

| Phase | Weeks | Output | Gate |
|---|---|---|---|
| 0. Baseline | 1 | Approved PRD, ADR, schema, route map, proof checklist | M1 |
| 1. Public launch-ready | 2–3 | Public site complete and capturing leads | Public launch |
| 2. Platform foundation | 3–5 | Postgres, auth, RBAC, storage, audit, CI, staging | M3 |
| 3. Portal MVP | 5–8 | Portal alpha/beta | M4 |
| 4. CMS integration + QA | 8–10 | Public reads DB, content migrated, tests passed | M7 |
| 5. Launch + hypercare | 10–15 | Live product, training, handover, final report | M8–M10 |

## 9. Open items

- Q-01 name/domain — confirmed Arch Labs / arch-labs.studio.
- Q-02 portal approach — spike.
- Q-03 real products — no.
- Q-04 team size and Reviewer — TBD.
- Q-05 brand assets — existing brand.
- Q-06 annotation data types/tools — TBD.
- Q-07 pricing display — proposed starting prices.
- Q-08 client-shared reports — no in v1.
- Q-09 privacy law — TBD.
- Q-10 review policy — all reviewed.
- Q-11 local SEO — TBD.
- Q-12 qualified inquiry definition — proposed above.
- Q-13 launch date and content freeze — TBD.
- Q-14 budget ceiling — TBD.

## 10. Definition of done

A requirement is done only when: code reviewed; tests pass; mobile and desktop verified; accessibility and performance targets met; deployed to staging; acceptance criteria demonstrated; documentation updated; no critical/high defect open.

## 11. PRD amendments proposed

- Process step names: keep **Discover, Design & Plan, Build & Execute, Review & QA, Launch & Support** (live site) and update PUB-036, which currently says “Discover, Plan, Build or Execute, Review and QA, Deliver and Support.”
- Keep `/work` instead of `/case-studies`; keep `/privacy` instead of `/privacy-policy`. Labels can say “Case studies” and “Privacy Policy.”
- Replace the generic 10-week plan with a staffing-based plan: 10–12 weeks with 1.5–2 FTE, or 15–20 weeks solo.
- Add a definition of “qualified inquiry.”
- Add a proof/permission gate before launch.
