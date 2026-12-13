# Arch Labs — Risk Register

**Date:** 12 December 2026  
**Review cadence:** Weekly during build; monthly after launch  
**Owner:** Arvind Narwani

| ID | Risk | Likelihood | Impact | Owner | Mitigation | Trigger / early warning |
|---|---|---|---|---|---|---|
| R-01 | Scope creep across 186 requirements | High | High | Owner | Scope freeze at M1; change control; every addition pairs with a removal or extension | New “must-have” request after freeze |
| R-02 | Content and proof missing at launch | Medium | High | Owner | Collect from Week 1; written permissions; anonymize; never invent | Fewer than 3 approved case studies by Week 6 |
| R-03 | Solo capacity / key-person dependency | High | High | Owner | Fixed build hours; 15% contingency; docs; company-owned accounts | More than one missed weekly demo |
| R-04 | CMS cannot meet approval/diff/checklist needs | Medium | High | Implementation lead | 2-day spike; custom admin fallback; never force-fit | Spike fails 2+ must-have criteria |
| R-05 | Security incident or data exposure | Low | High | Implementation lead | 2FA, least privilege, RLS, signed URLs, security test, monitoring | Failed login spike; dependency CVE |
| R-06 | Data loss | Low | High | Implementation lead | Daily backups, PITR, quarterly restore drill | Backup job failure; restore test failure |
| R-07 | Performance regression from CMS/analytics | Medium | Medium | Implementation lead | Performance budget; Lighthouse CI; keep portal out of public bundle | LCP/INP/CLS miss on staging |
| R-08 | SEO results slower than expected | High | Medium | Owner / SEO lead | 3–6 month expectation; leading indicators; content cadence | No keyword movement by month 3 |
| R-09 | Legal / privacy gap | Medium | High | Owner | Decide jurisdiction; professional review; consent; no false claims | Missing cookie policy or consent at launch |
| R-10 | Low portal adoption | Medium | Medium | Owner | Training; simple screens; policy that all changes go through the portal | Content edited outside the portal |
| R-11 | Review bottleneck | Medium | Medium | Reviewer | 24-hour SLA; reminders; escalation; backup reviewer | Median approval > 24h |
| R-12 | Domain / account ownership gap | Low | Medium | Owner | Company-owned accounts; registrar lock; 2FA; password manager | Any account under a personal email |
| R-13 | Vendor lock-in / price change | Medium | Medium | Implementation lead | Standard Postgres; exportable data; migration path | Price increase or feature removal |
| R-14 | Form spam / abuse | High | Low | Implementation lead | Turnstile/honeypot; rate limiting; spam status | Inbox spam > 10% |
| R-15 | Process/spec drift between PRD and live site | Medium | Medium | Owner | Keep one canonical five-step set; update PRD; use `data.ts` for copy | Two different step names in public content |
| R-16 | OneDrive / local environment corruption | Medium | Medium | Implementation lead | Build from local mirror; move repo out of OneDrive before portal work | `node_modules` lock/corruption |

## Escalation

- **High impact + high likelihood:** raise at the weekly review; stop and re-plan.
- **Security or data loss:** stop feature work; contain, assess, document, notify.
- **Scope change:** log in change control; owner approves, defers, or rejects.
