# Arch Labs — Content Model

**Status:** Draft for the portal spike  
**Date:** 12 December 2026  
**Database:** PostgreSQL (Supabase recommended)

## 1. Design principles

- **One shared content spine.** Every editable public item has a `content_items` row for identity, slug, status, SEO, and publishing. Type-specific tables hold the fields that differ.
- **Publish only from approved.** The public site reads a `published` view, never the working tables.
- **Versions are snapshots.** Every save creates a `content_versions` row. Restoring creates a new version; history is never overwritten.
- **Audit is append-only.** No updates or deletes on `audit_log`.
- **Private files stay private.** Reports live in a private bucket and are served through short-lived signed URLs.
- **RLS is the boundary.** The public site and portal use different roles. The service-role key is server-side only.

## 2. Core entities

### `content_items`

| Field | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key |
| `type` | enum | `service`, `solution`, `case_study`, `blog_post`, `team_member`, `testimonial`, `faq`, `static_page` |
| `slug` | text | Unique per type; lowercase, hyphens |
| `title` | text | Required |
| `status` | enum | `draft`, `in_review`, `approved`, `published`, `archived` |
| `excerpt` | text | Optional summary |
| `body` | jsonb | Rich-text document |
| `featured` | boolean | Home/listing feature flag |
| `sort_order` | int | Manual ordering |
| `seo_title` | text | ≤60 chars target |
| `seo_description` | text | ≤160 chars target |
| `canonical_url` | text | Optional override |
| `og_image_id` | uuid | FK `media` |
| `noindex` | boolean | Default false |
| `published_at` | timestamptz | Set on publish |
| `scheduled_for` | timestamptz | Approved items only |
| `created_by` | uuid | FK `users` |
| `updated_by` | uuid | FK `users` |
| `created_at` | timestamptz | Default now |
| `updated_at` | timestamptz | Default now |

Constraints: unique `(type, slug)`; index `(status, published_at)`; index `(type, featured, sort_order)`.

### Type tables

| Table | Key fields |
|---|---|
| `services` | `content_item_id` PK, `pillar`, `summary`, `who_for text[]`, `approach jsonb`, `deliverables text[]`, `tools text[]`, `pricing_model`, `faq_ids uuid[]` |
| `solutions` | `content_item_id` PK, `service_id`, `outcome`, `inclusions text[]`, `timeline`, `pricing_model`, `starting_price numeric`, `currency`, `cta_label`, `faq_ids uuid[]` |
| `case_studies` | `content_item_id` PK, `client_name`, `anonymized boolean`, `permission_obtained boolean`, `challenge`, `solution jsonb`, `process jsonb`, `results jsonb`, `metrics jsonb`, `tools text[]`, `timeline`, `testimonial_id`, `related_service_ids uuid[]` |
| `blog_posts` | `content_item_id` PK, `author_id`, `category_id`, `tags text[]`, `reading_time`, `toc jsonb`, `related_post_ids uuid[]` |
| `team_members` | `content_item_id` PK, `user_id` nullable, `role`, `bio`, `skills text[]`, `linkedin`, `photo_id` |
| `testimonials` | `content_item_id` PK, `quote`, `person_name`, `person_role`, `company`, `permission_obtained boolean`, `related_service_ids uuid[]` |
| `faqs` | `content_item_id` PK, `question`, `answer`, `related_service_ids uuid[]`, `related_solution_ids uuid[]` |
| `static_pages` | `content_item_id` PK, `body jsonb` |

### `content_versions`

| Field | Type | Notes |
|---|---|---|
| `id` | uuid | PK |
| `content_item_id` | uuid | FK, cascade |
| `version_number` | int | Unique per item |
| `snapshot` | jsonb | Full item snapshot |
| `author_id` | uuid | FK `users` |
| `change_note` | text | Optional |
| `created_at` | timestamptz | Default now |

Unique `(content_item_id, version_number)`.

### `media`

`id`, `filename`, `mime`, `size`, `width`, `height`, `alt`, `bucket` (`public`/`private`), `path`, `uploaded_by`, `created_at`. Alt text is required before an image can be used in submitted content.

### `users`

`id`, `email` unique, `name`, `role` (`admin`, `reviewer`, `team_member`), `status` (`active`, `inactive`), `two_factor_enabled`, `last_login_at`, `created_at`. Deactivate, never delete.

### `inquiries`

`id`, `name`, `email`, `company`, `phone`, `services text[]`, `project_type`, `budget_range`, `timeline`, `message`, `source`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `referrer`, `status` (`new`, `qualified`, `won`, `lost`, `spam`), `notes`, `created_at`, `updated_at`.

Retention: 24 months unless won; delete personal data within 30 days on request.

### `reports`

`id`, `title`, `type` (`development`, `seo`, `annotation`), `period_start`, `period_end`, `status` (`submitted`, `under_review`, `approved`, `rejected`), `file_id`, `uploaded_by`, `reviewer_id`, `reviewed_at`, `notes`, `created_at`. Files are private; signed URLs expire in 60 minutes.

### `audit_log`

`id`, `actor_id`, `action`, `entity_type`, `entity_id`, `before jsonb`, `after jsonb`, `ip`, `user_agent`, `created_at`. Append-only. Retain per NFR-32.

### `notifications`

`id`, `user_id`, `type`, `payload jsonb`, `read_at`, `created_at`. Email preferences per user.

### `site_settings`

`key` text PK, `value` jsonb, `updated_by`, `updated_at`. Brand, contact details, SEO defaults, notification recipients, maintenance mode.

### `redirects`

`id`, `from_path` unique, `to_path`, `status_code` default 301, `created_at`. Created automatically when a published slug changes.

## 3. Relationships

- Service 1—N Solutions; Service N—M Case Studies; Service N—M FAQs.
- Solution 1—N Case Studies; Solution N—M FAQs.
- Blog Post N—1 Category; Blog Post N—M Tags; Blog Post N—M Related Posts.
- Team Member 1—1 User (optional).
- Testimonial N—M Services; Testimonial 1—1 Case Study (optional).
- Media N—M Content Items.

## 4. Workflow

```
draft → in_review → approved → published
  ↑         ↓            ↓
  └── changes requested └── scheduled (approved only)
published → archived / unpublished
```

- Team Member creates/edits drafts and submits.
- Reviewer approves or requests changes.
- Admin publishes, unpublishes, archives.
- Editing a published item creates a **new draft version**; the published version stays live until the new version is approved and published.
- Pre-submit checklist blocks submission until required fields, alt text, and SEO fields are present.
- A named case study cannot be approved unless `permission_obtained = true`.

## 5. Permissions

| Action | Admin | Reviewer | Team Member |
|---|---|---|---|
| Create/edit own draft | Yes | Yes | Yes |
| Edit any draft | Yes | Yes | No |
| Submit for review | Yes | Yes | Yes |
| Approve / request changes | Yes | Yes | No |
| Publish / unpublish / archive | Yes | No | No |
| Manage users and roles | Yes | No | No |
| View full audit log | Yes | Content audit | Own item history |
| Upload reports | Yes | Yes | Yes |
| Review reports | Yes | Yes | No |
| View inquiries | Yes | Yes | No |
| Edit site settings | Yes | No | No |

## 6. RLS and public reads

- `public` role: select from a `published_content` view only. No access to `users`, `inquiries`, `reports`, `audit_log`.
- `authenticated team`: select/insert/update content; no hard delete.
- `reviewer`: update status to `approved`/`draft`; no publish.
- `admin`: all content actions; publish; user/settings management.
- Service-role key: server-side only, never shipped to the browser.

## 7. SQL sketch

```sql
create type content_type as enum
  ('service','solution','case_study','blog_post','team_member','testimonial','faq','static_page');

create type content_status as enum
  ('draft','in_review','approved','published','archived');

create table content_items (
  id uuid primary key default gen_random_uuid(),
  type content_type not null,
  slug text not null,
  title text not null,
  status content_status not null default 'draft',
  excerpt text,
  body jsonb,
  featured boolean not null default false,
  sort_order int not null default 0,
  seo_title text,
  seo_description text,
  canonical_url text,
  og_image_id uuid,
  noindex boolean not null default false,
  published_at timestamptz,
  scheduled_for timestamptz,
  created_by uuid,
  updated_by uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (type, slug)
);

create table content_versions (
  id uuid primary key default gen_random_uuid(),
  content_item_id uuid not null references content_items(id) on delete cascade,
  version_number int not null,
  snapshot jsonb not null,
  author_id uuid,
  change_note text,
  created_at timestamptz not null default now(),
  unique (content_item_id, version_number)
);

create table inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  phone text,
  services text[] not null default '{}',
  project_type text,
  budget_range text,
  timeline text,
  message text not null,
  source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  referrer text,
  status text not null default 'new',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid,
  action text not null,
  entity_type text,
  entity_id uuid,
  before jsonb,
  after jsonb,
  ip text,
  user_agent text,
  created_at timestamptz not null default now()
);
```

## 8. Migration from the current site

Current content lives in `src/lib/data.ts`:

- `services` → Service records.
- `projects` → Case Study records.
- `process` → Static Page or structured Process content.
- `testimonials` → Testimonial records.
- `faqs` → FAQ records.

The public components should read through a repository interface (`getServices()`, `getCaseStudies()`, etc.) so the data source can move from the local file to the database without rewriting pages.
