# Arch Labs — Environment Variables

**Date:** 12 December 2026  
**Rule:** Secrets stay in Vercel/GitHub settings and a password manager. Never commit them.

## Public site

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | No | Override the Formspree endpoint used for inquiry notifications. Falls back to the value in `src/lib/data.ts`. |
| `NEXT_PUBLIC_GA_ID` | No | GA4 measurement ID. When set, the consent banner appears and GA loads only after the visitor accepts. |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | No | Privacy-friendly analytics alternative already wired in `layout.tsx`. |

## Inquiry pipeline (server only)

| Variable | Required | Purpose |
|---|---|---|
| `SUPABASE_URL` | No | Supabase project URL. When set with the service key, inquiries are stored in the `inquiries` table. |
| `SUPABASE_SERVICE_ROLE_KEY` | No | Server-side key for inserts. Never expose to the browser. |
| `RESEND_API_KEY` | No | Sends inquiry notification email through Resend. |
| `INQUIRY_FROM_EMAIL` | No | Verified sender address for Resend. |
| `INQUIRY_NOTIFY_EMAIL` | No | Where notifications go. Defaults to the brand email. |

## Behavior when variables are missing

- No Supabase: inquiries are not stored in the database.
- No Resend: notifications go through Formspree (the current path).
- No Formspree: the API returns 502 and the form tells the visitor to email or WhatsApp.
- No GA ID: no analytics and no consent banner.

## Portal (future)

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection for the portal |
| `AUTH_SECRET` | Session signing |
| `SUPABASE_ANON_KEY` | Browser-side auth if Supabase Auth is used |
| `S3_*` | Private report storage |

## Local development

Create `.env.local` in the project root (it is git-ignored):

```bash
NEXT_PUBLIC_FORMSPREE_ENDPOINT=
NEXT_PUBLIC_GA_ID=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
INQUIRY_FROM_EMAIL=
INQUIRY_NOTIFY_EMAIL=
```
