# End-to-end and accessibility checks

Regression scripts for the public site and the team portal. Each script is a standalone Node program that drives a real browser with Playwright and cleans up the data it creates.

## Prerequisites

- Node 24 (`npm test` uses native TypeScript for the domain unit tests).
- A running app: `npm run dev`, or `npm run build && npm start`.
- `.env.local` with the Supabase values (`vercel env pull .env.local`). The preview flow also requires `PORTAL_TEST_EMAIL` and `PORTAL_TEST_PASSWORD` for an active portal account with permission to preview drafts; do not hardcode credentials in test files.
- Test tooling (not shipped as dependencies):

```powershell
npm install --no-save playwright axe-core
npx playwright install chromium
```

`BASE_URL` defaults to the live site in some scripts and `http://localhost:3000` in others; set it explicitly:

```powershell
$env:BASE_URL = "http://localhost:3000"
```

## Portal flows

These create temporary users in the configured Supabase project and delete them at the end. Do not point them at a project that holds real accounts without understanding that.

| Script | Covers |
|---|---|
| `auth.e2e.mjs` | Protected redirect, bad password, login, role nav, sign out |
| `mfa.e2e.mjs` | Forced 2FA enrollment, TOTP verify, login challenge, password change |
| `content-workflow.e2e.mjs` | Create content, save version, submit, approve, publish, lock, history, inquiry update |
| `reports.e2e.mjs` | Report upload, private storage, signed download, approval |
| `reports-team.e2e.mjs` | Team upload, own-report visibility, no review controls |
| `users.e2e.mjs` | Create account, role change, deactivate (blocked login), reactivate |
| `preview.e2e.mjs` | Draft preview in the portal, draft absent from the public blog |

Run one at a time:

```powershell
node --env-file=.env.local tests/e2e/auth.e2e.mjs
```

## Public site

| Script | Covers |
|---|---|
| `a11y.mjs` | axe-core audit across public pages; reports violations per page |
| `menu.mjs` | Navigation and mobile menu at 390/768/1024/1280/1440px; writes screenshots |

```powershell
node tests/e2e/a11y.mjs
node tests/e2e/menu.mjs
```

## Domain unit tests

The portal rules (roles, lifecycle, permissions, submission checklist) run without a browser:

```powershell
npm test
```
