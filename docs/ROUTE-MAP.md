# Arch Labs — Route Map

**Date:** 12 December 2026  
**Decision:** Keep live URLs that already work. Prefer labels over URL churn.  
**Rule:** Every route has one canonical URL, one H1, unique metadata, and a breadcrumb trail on inner pages.

## 1. Current live routes

| Route | Status | Notes |
|---|---|---|
| `/` | Live | Home with sections |
| `/services` | Live | Services hub |
| `/services/web-development` | Live | Service page |
| `/services/seo` | Live | Service page |
| `/services/data-annotation` | Live | Service page |
| `/work` | Live | Case studies list |
| `/work/[slug]` | Live | 3 case studies |
| `/process` | **New** | Five-step specification page |
| `/privacy` | Live | Privacy policy |
| `/terms` | Live | Terms |
| `/sitemap.xml` | Live | Static list |
| `/robots.txt` | Live | Allow all |

## 2. Target routes

| Route | Action | Priority | Notes |
|---|---|---|---|
| `/` | Keep | Must | Add proof bar, featured solutions, latest posts, final CTA |
| `/services` | Keep | Must | Add solutions cross-links |
| `/services/web-development` | Keep + upgrade | Must | Shared service template, FAQ, pricing model, related case studies |
| `/services/seo` | Keep + upgrade | Must | Add sample report excerpt |
| `/services/data-annotation` | Keep + upgrade | Must | Add data types, annotation types, accuracy, pilot offer |
| `/solutions` | Build | Must | Six packages |
| `/solutions/[slug]` | Build | Must | Detail + request package |
| `/work` | Keep | Must | Label “Case studies”; add filters (Should) |
| `/work/[slug]` | Keep + upgrade | Must | Metrics, permissions, anonymization, related services |
| `/process` | Built | Must | Duration, our actions, client actions, deliverables |
| `/about` | Build | Must | Story, mission, values, founder-led team |
| `/blog` | Build | Must | Paginated listing, categories, featured post |
| `/blog/[slug]` | Build | Must | Post template, Article schema |
| `/blog/category/[slug]` | Build | Must | Filtered listing |
| `/contact` | Build | Must | Standalone contact page |
| `/get-a-quote` | Build | Must | Detailed quote form |
| `/security` | Build | Must | NDA, data handling, retention |
| `/cookie-policy` | Build | Must | Cookie policy |
| `/rss.xml` | Build | Should | Blog feed |
| `/privacy` | Keep | Must | Keep URL; label “Privacy Policy” |
| `/terms` | Keep | Must | — |
| `/portal` | Separate app | Must | `portal.arch-labs.studio`; `noindex` |
| `/staging` | Separate env | — | Basic auth or `noindex` |

## 3. Redirects and aliases

| From | To | Code | Reason |
|---|---|---|---|
| `/case-studies` | `/work` | 301 | If the PRD URL is ever published or linked |
| `/case-studies/[slug]` | `/work/[slug]` | 301 | Same |
| `/work/style-by-sajda` | `/work` | 301 | Project removed at the owner's request (existing e-commerce store) |
| `/privacy-policy` | `/privacy` | 301 | PRD naming alias |
| `/privacy-policy/` | `/privacy` | 301 | Trailing slash |
| `/#process` | `/process` | Link, not redirect | Keep home story; add page link |
| `/#about` | `/about` | Link, not redirect | Keep home section; add page link |
| `/#contact` | `/contact` | Link, not redirect | Keep home section; add page link |

Do **not** redirect the homepage anchors — they are part of the current experience. Add standalone pages and link to them.

## 4. Navigation

Proposed header:

- Services (dropdown: Web Development, SEO, Data Annotation)
- Solutions
- Work
- Process
- About
- Blog
- Contact
- **Get a Quote** (primary button)

Keep `Process` pointing to `/#process` until the standalone page has been live for a week, then consider `/process`. Until then, link to `/process` from the home story and the footer.

## 5. SEO rules

- **Canonicals:** every page self-canonical. No canonical from a home section.
- **Titles:** unique per page; template `%s | Arch Labs`.
- **Descriptions:** unique, 140–160 chars.
- **H1:** exactly one per page; matches search intent.
- **Breadcrumbs:** visible on all inner pages + `BreadcrumbList` JSON-LD.
- **Structured data:**
  - Site-wide: `Organization`, `WebSite`.
  - Service: `Service`, `FAQPage`, `BreadcrumbList`.
  - Solution: `Service` with `Offer`, `BreadcrumbList`.
  - Case study: `Article`, `BreadcrumbList`.
  - Blog post: `BlogPosting`, `BreadcrumbList`.
  - About: `AboutPage`.
  - Contact: `ContactPage`.
- **Sitemap:** generated from published content; no drafts, no portal, no staging.
- **RSS:** `/rss.xml` for blog posts.
- **Robots:** public site allows crawling; portal and staging return `noindex` and disallow all.
- **OG images:** per-page; default branded image fallback.
- **Redirects:** 301 for slug changes; 410 for archived content where appropriate.

## 6. Implementation notes

- Add a reusable `Breadcrumbs` component.
- Add a reusable `JsonLd` component (done).
- Add a `buildMetadata()` helper for title/description/canonical/OG.
- Move route lists into a single source (`src/lib/routes.ts`) so the sitemap, nav, and tests stay aligned.
- Add a redirect table to `next.config.mjs` or middleware once the portal is live.
- Keep `/work` as the canonical case-study URL; update the PRD accordingly.
