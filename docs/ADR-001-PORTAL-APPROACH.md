# ADR-001 — Portal Approach: Directus vs Custom Admin

**Status:** Proposed — decision after a 2-day spike  
**Date:** 12 December 2026  
**Deciders:** Arvind Narwani (Owner), implementation lead  
**Related:** PRD §16.1, Q-02, §8 Portal Requirements

## 1. Context

The PRD recommends a headless CMS/admin framework, **Directus**, on PostgreSQL, with custom extensions for review, diff, and approvals. The fallback is a custom Next.js admin.

The portal is not a generic blog admin. Its value is the workflow:

- Draft → In Review → Approved → Published.
- Every save is a version; side-by-side diff; restore creates a new version.
- Pre-submit checklist blocks incomplete submissions.
- Reviewer queue with age and ownership.
- Private report library with signed URLs.
- Inquiry inbox, roles, audit log, 2FA, settings.

The public site is already Next.js/TypeScript. The portal will share the database, not the public bundle.

## 2. Options

| Option | Description | Strengths | Weaknesses |
|---|---|---|---|
| **A. Directus + extensions** | Directus on PostgreSQL; custom extensions/flows for approval, checklist, diff, reports | Fast CRUD, auth/RBAC, media, revisions, admin UI; PRD default | Custom workflow/diff/report UI may need extensions; two systems to operate; upgrade surface |
| **B. Custom Next.js admin** | Separate Next.js app on Supabase (Postgres/Auth/Storage); bespoke UI | Exact workflow fit; one language; full control of UX/audit; shared types | More build time; must build auth/2FA/media/audit carefully |
| **C. Hybrid** | Directus for content CRUD; custom approval service/UI | Uses CMS strengths; custom where it matters | Most moving parts; duplicated auth/UI; highest complexity |

## 3. Evaluation criteria

Score each 1–5. A usable option must score **≥4** on criteria 1–6.

| # | Criterion | Why it matters |
|---|---|---|
| 1 | Four-state workflow with role gates | Core product requirement |
| 2 | Version snapshot + side-by-side diff + restore | Core audit requirement |
| 3 | Pre-submit checklist enforcement | Prevents incomplete publishing |
| 4 | Reviewer queue with age/ownership | Approval SLA |
| 5 | Private report library + signed URLs | Confidentiality |
| 6 | RBAC + 2FA + session/lockout policies | Security baseline |
| 7 | Media library, alt text, WebP/resize | Content operations |
| 8 | Preview link that renders the real public page | Editorial quality |
| 9 | Publish webhook / ISR revalidation | Public site freshness |
| 10 | Audit log coverage | Traceability |
| 11 | Build/operating effort | Timeline |
| 12 | Lock-in and exit path | Long-term risk |

## 4. Two-day spike

**Day 1 — Directus**

- Install Directus against PostgreSQL (local or Supabase).
- Model `Service`, `Solution`, `CaseStudy`, `BlogPost`, `Testimonial`, `FAQ`, `TeamMember`.
- Create Admin/Reviewer/Team roles and one user per role.
- Configure a four-state workflow with role gates.
- Test version history and diff.
- Test private file storage and signed access.
- Test preview and webhook.

**Day 2 — Custom thin slice**

- Supabase project: `content_items`, `content_versions`, `users`, `audit_log`.
- Auth: invite-only, 2FA, session rules.
- One content type end-to-end: draft → review → approve → publish.
- One version diff and restore.
- One signed report upload/download.
- Publish webhook to the public site.

**Spike exit:** pick the option that passes the most must-have criteria without custom work exceeding **3 days**.

## 5. Decision rule

- If Directus passes criteria 1–6 with **≤3 days** of extensions/configuration, choose **A**.
- Otherwise choose **B**.
- Do not choose **C** for v1.

## 6. Current leaning

**Lean B (custom Next.js admin)** because the approval workflow, diff, checklist, and report review are the product, and the team is already a Next.js shop. Directus is the faster path if its workflow engine handles the state machine and checklist cleanly.

This is a leaning, not a decision. The spike decides.

## 7. Consequences

### If A (Directus)

- Faster CRUD/admin start.
- Must document Directus extensions, upgrades, and backup/restore.
- Public site reads published data via API or database view.
- Two runtimes to monitor.

### If B (custom)

- More upfront build (auth, media, audit, editor).
- Exact workflow and UI fit.
- One language and one deployment model.
- Must implement 2FA, session expiry, lockout, and audit rigorously.

## 8. Spike acceptance checklist

- [ ] Admin can invite a user and assign a role.
- [ ] Team Member can create a draft and submit it.
- [ ] Submission is blocked when the checklist fails.
- [ ] Reviewer can see the queue, age, and diff, then approve or request changes.
- [ ] Admin can publish; the public page revalidates.
- [ ] Every save creates a version; restore creates a new version.
- [ ] A named case study cannot be approved without permission.
- [ ] Report upload is private; download uses a signed URL.
- [ ] Login, approval, publish, and user changes appear in the audit log.
- [ ] No public route can read drafts, inquiries, reports, or users.
