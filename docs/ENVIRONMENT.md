# Arch Labs — Environment Variables

**Updated:** 31 December 2026
**Rule:** Secrets stay in Vercel/GitHub settings and a password manager. Never commit them. `.env.local` is git-ignored.

## Public site

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | No | Override the Formspree endpoint used for inquiry notifications. Falls back to `brand.formspreeEndpoint` in `src/lib/data.ts`. |
| `NEXT_PUBLIC_GA_ID` | No | GA4 measurement ID. When set, the consent banner appears and GA loads only after the visitor accepts. |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | No | Privacy-friendly analytics domain wired in `src/app/layout.tsx`. |

## Supabase (public site + portal backend)

| Variable | Required | Purpose |
|---|---|---|
| `SUPABASE_URL` | Yes (portal) | Supabase project URL. Used by middleware, server client, public client, admin client, and inquiry persistence. |
| `SUPABASE_ANON_KEY` | Yes (portal) | Browser-safe anon key; used with `@supabase/ssr` for session cookies and with RLS for published content. |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes (portal) | Server-only admin key (bypasses RLS). Used by admin client, inquiry persistence, seed scripts, and outreach automation. Never expose to the browser. |

Apply migrations in `supabase/migrations/` (`0001_init.sql` through `0005_outreach.sql`) before enabling portal login. Every table has RLS enabled.

## Portal

The portal runs on this Next.js app at `/portal` and `portal.arch-labs.studio` (rewritten by `src/middleware.ts`). It uses Supabase Auth with invite-only profiles, role-based access (`admin`, `reviewer`, `team_member`), enforced 2FA for admins/reviewers, private report storage with signed URLs, and an audit log. No separate `DATABASE_URL`, `AUTH_SECRET`, or `S3_*` variables are needed.

Portal routes return `X-Robots-Tag: noindex, nofollow` and are disallowed in `robots.txt`.

## Inquiry pipeline (server only)

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | No | Sends inquiry notification email (and optional outreach) through Resend. |
| `INQUIRY_FROM_EMAIL` | No | Verified sender address for Resend. |
| `INQUIRY_NOTIFY_EMAIL` | No | Where notifications go. Defaults to `brand.email`. |
| `TURNSTILE_SECRET_KEY` | Recommended (prod) | Cloudflare Turnstile secret for `/api/inquiry`. When set, a missing or invalid `cf-turnstile-response` fails closed with HTTP 400. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Recommended (prod) | Turnstile site key. When set, the widget renders in `InquiryForm` and `AuditForm`. Leave both unset only in local/dev testing. |

Behavior when variables are missing:
- **No Supabase:** portal cannot sign in; inquiries are not stored in the database.
- **No Resend:** inquiry notifications fall back to Formspree.
- **No Formspree:** `/api/inquiry` returns 502 and the form asks the visitor to email or WhatsApp.
- **No GA ID:** no analytics and no consent banner.
- **No Turnstile keys:** honeypot + in-memory IP rate limit (5 requests / 10 min per instance) are the only spam controls. For multi-instance deployments, pair with a platform WAF or shared rate store.

## Outreach automation & AI (optional)

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY`, `GEMINI_MODEL` | AI provider (Gemini preferred when both keys exist). |
| `OPENAI_API_KEY`, `OPENAI_MODEL` | AI provider fallback. |
| `OUTREACH_AUTO_SEND`, `OUTREACH_MIN_SCORE` | Controls `scripts/automation/outreach.mjs`. |
| `NAME_API_USER`, `NAME_API_TOKEN` | Resend DNS setup helper (`scripts/setup-resend-dns.mjs`). |

## Security headers

`next.config.mjs` sets HSTS, `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy` on all routes. The CSP allowlists only the origins used by this app (Next.js, Unsplash, the Drei HDRI at `raw.githack.com` and its redirect target `raw.githubusercontent.com`, Turnstile, GA4, Plausible). Fonts are self-hosted in `src/app/fonts/`, so builds do not depend on Google Fonts being reachable. Update `contentSecurityPolicy` in `next.config.mjs` whenever a new third-party script, font, image, or analytics origin is added.

## Local development

Create `.env.local` in the project root and pull production values with `vercel env pull .env.local` when needed.

On this Windows machine, PowerShell's execution policy blocks `npm.ps1`. Use `npm.cmd` directly or invoke npm via Node:

```powershell
node "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" run dev
node --test "src/**/*.test.ts"
```
