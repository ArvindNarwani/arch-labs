-- Arch Labs portal schema — initial migration
-- Date: 2026-12-12
-- Status: DRAFT. Apply in a Supabase project and test RLS before relying on it.
-- Source of truth for the model: docs/CONTENT-MODEL.md

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------

create type public.content_type as enum
  ('service','solution','case_study','blog_post','team_member','testimonial','faq','static_page');

create type public.content_status as enum
  ('draft','in_review','approved','published','archived');

create type public.user_role as enum ('admin','reviewer','team_member');
create type public.user_status as enum ('active','inactive');

create type public.inquiry_status as enum ('new','qualified','won','lost','spam');
create type public.report_type as enum ('development','seo','annotation');
create type public.report_status as enum ('submitted','under_review','approved','rejected');

-- ---------------------------------------------------------------------------
-- Team profiles (one row per Supabase auth user)
-- ---------------------------------------------------------------------------

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  name text not null default '',
  role public.user_role not null default 'team_member',
  status public.user_status not null default 'active',
  two_factor_enabled boolean not null default false,
  last_login_at timestamptz,
  created_at timestamptz not null default now()
);

-- Security-definer helper so RLS policies can read the caller's role
-- without recursing into profiles policies.
create or replace function public.current_role()
returns public.user_role
language sql
security definer
set search_path = public
stable
as $$
  select role from public.profiles where id = auth.uid() and status = 'active';
$$;

-- ---------------------------------------------------------------------------
-- Content spine
-- ---------------------------------------------------------------------------

create table public.content_items (
  id uuid primary key default gen_random_uuid(),
  type public.content_type not null,
  slug text not null,
  title text not null,
  status public.content_status not null default 'draft',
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
  created_by uuid references public.profiles(id),
  updated_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (type, slug)
);

create index content_items_status_idx on public.content_items (status, published_at desc);
create index content_items_type_idx on public.content_items (type, featured, sort_order);

create table public.content_versions (
  id uuid primary key default gen_random_uuid(),
  content_item_id uuid not null references public.content_items(id) on delete cascade,
  version_number int not null,
  snapshot jsonb not null,
  author_id uuid references public.profiles(id),
  change_note text,
  created_at timestamptz not null default now(),
  unique (content_item_id, version_number)
);

create table public.media (
  id uuid primary key default gen_random_uuid(),
  filename text not null,
  mime text not null,
  size int not null,
  width int,
  height int,
  alt text,
  bucket text not null check (bucket in ('public','private')),
  path text not null,
  uploaded_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

alter table public.content_items
  add constraint content_items_og_image_fk
  foreign key (og_image_id) references public.media(id) on delete set null;

-- ---------------------------------------------------------------------------
-- Type tables
-- ---------------------------------------------------------------------------

create table public.services (
  content_item_id uuid primary key references public.content_items(id) on delete cascade,
  pillar text not null,
  summary text,
  who_for text[] not null default '{}',
  deliverables text[] not null default '{}',
  tools text[] not null default '{}',
  pricing_model text
);

create table public.solutions (
  content_item_id uuid primary key references public.content_items(id) on delete cascade,
  service_id uuid references public.services(content_item_id),
  outcome text,
  inclusions text[] not null default '{}',
  timeline text,
  pricing_model text,
  starting_price numeric(10,2),
  currency text not null default 'USD'
);

create table public.case_studies (
  content_item_id uuid primary key references public.content_items(id) on delete cascade,
  client_name text,
  anonymized boolean not null default false,
  permission_obtained boolean not null default false,
  challenge text,
  solution jsonb,
  process jsonb,
  results jsonb,
  metrics jsonb,
  tools text[] not null default '{}',
  timeline text,
  testimonial_id uuid,
  related_service_ids uuid[] not null default '{}'
);

create table public.blog_posts (
  content_item_id uuid primary key references public.content_items(id) on delete cascade,
  author_id uuid references public.profiles(id),
  category text,
  tags text[] not null default '{}',
  reading_time text,
  related_post_ids uuid[] not null default '{}'
);

create table public.team_members (
  content_item_id uuid primary key references public.content_items(id) on delete cascade,
  user_id uuid references public.profiles(id),
  role text,
  bio text,
  skills text[] not null default '{}',
  linkedin text,
  photo_id uuid references public.media(id)
);

create table public.testimonials (
  content_item_id uuid primary key references public.content_items(id) on delete cascade,
  quote text,
  person_name text,
  person_role text,
  company text,
  permission_obtained boolean not null default false
);

create table public.faqs (
  content_item_id uuid primary key references public.content_items(id) on delete cascade,
  question text not null,
  answer text not null
);

create table public.static_pages (
  content_item_id uuid primary key references public.content_items(id) on delete cascade
);

-- ---------------------------------------------------------------------------
-- Inquiries, reports, audit, notifications, settings, redirects
-- ---------------------------------------------------------------------------

create table public.inquiries (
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
  status public.inquiry_status not null default 'new',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index inquiries_status_idx on public.inquiries (status, created_at desc);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type public.report_type not null,
  period_start date,
  period_end date,
  status public.report_status not null default 'submitted',
  file_path text not null,
  uploaded_by uuid references public.profiles(id),
  reviewer_id uuid references public.profiles(id),
  reviewed_at timestamptz,
  notes text,
  created_at timestamptz not null default now()
);

create table public.audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id),
  action text not null,
  entity_type text,
  entity_id uuid,
  before jsonb,
  after jsonb,
  ip text,
  user_agent text,
  created_at timestamptz not null default now()
);

create index audit_log_created_idx on public.audit_log (created_at desc);
create index audit_log_entity_idx on public.audit_log (entity_type, entity_id);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null,
  payload jsonb,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_by uuid references public.profiles(id),
  updated_at timestamptz not null default now()
);

create table public.redirects (
  id uuid primary key default gen_random_uuid(),
  from_path text not null unique,
  to_path text not null,
  status_code int not null default 301,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Workflow enforcement (mirrors src/lib/portal/domain.ts)
-- ---------------------------------------------------------------------------

create or replace function public.enforce_content_workflow()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  r public.user_role;
begin
  if new.status = old.status then
    return new;
  end if;

  -- Service role and migrations have no JWT: trusted.
  r := public.current_role();
  if r is null then
    return new;
  end if;

  if not (
       (old.status = 'draft'     and new.status = 'in_review')
    or (old.status = 'in_review' and new.status in ('approved','draft'))
    or (old.status = 'approved'  and new.status in ('published','draft'))
    or (old.status = 'published' and new.status in ('archived','draft'))
    or (old.status = 'archived'  and new.status = 'draft')
  ) then
    raise exception 'Invalid content transition: % -> %', old.status, new.status;
  end if;

  if new.status = 'approved' and r not in ('admin','reviewer') then
    raise exception 'Only an Admin or Reviewer can approve content';
  end if;

  if new.status = 'published' and r <> 'admin' then
    raise exception 'Only an Admin can publish content';
  end if;

  return new;
end;
$$;

create trigger content_items_workflow
before update of status on public.content_items
for each row execute function public.enforce_content_workflow();

create or replace function public.enforce_proof_permissions()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  ok boolean;
begin
  if new.status = 'approved' and old.status <> 'approved' then
    if new.type = 'case_study' then
      select coalesce(permission_obtained or anonymized, false)
        into ok
        from public.case_studies
        where content_item_id = new.id;
      if not coalesce(ok, false) then
        raise exception 'Case study needs written permission or must be anonymized before approval';
      end if;
    elsif new.type = 'testimonial' then
      select coalesce(permission_obtained, false)
        into ok
        from public.testimonials
        where content_item_id = new.id;
      if not coalesce(ok, false) then
        raise exception 'Testimonial needs permission before approval';
      end if;
    end if;
  end if;
  return new;
end;
$$;

create trigger content_items_proof_permissions
before update of status on public.content_items
for each row execute function public.enforce_proof_permissions();

-- ---------------------------------------------------------------------------
-- Updated-at trigger
-- ---------------------------------------------------------------------------

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger content_items_touch before update on public.content_items
for each row execute function public.touch_updated_at();

create trigger inquiries_touch before update on public.inquiries
for each row execute function public.touch_updated_at();

create trigger site_settings_touch before update on public.site_settings
for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Row-level security
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.content_items enable row level security;
alter table public.content_versions enable row level security;
alter table public.media enable row level security;
alter table public.services enable row level security;
alter table public.solutions enable row level security;
alter table public.case_studies enable row level security;
alter table public.blog_posts enable row level security;
alter table public.team_members enable row level security;
alter table public.testimonials enable row level security;
alter table public.faqs enable row level security;
alter table public.static_pages enable row level security;
alter table public.inquiries enable row level security;
alter table public.reports enable row level security;
alter table public.audit_log enable row level security;
alter table public.notifications enable row level security;
alter table public.site_settings enable row level security;
alter table public.redirects enable row level security;

-- Profiles: read self; admins manage all.
create policy profiles_select_self on public.profiles
  for select using (id = auth.uid() or public.current_role() = 'admin');
create policy profiles_update_self on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());
create policy profiles_admin_all on public.profiles
  for all using (public.current_role() = 'admin') with check (public.current_role() = 'admin');

-- Published content is public; team reads drafts; only admins delete.
create policy content_public_read on public.content_items
  for select using (status = 'published' and not noindex);
create policy content_team_read on public.content_items
  for select using (public.current_role() is not null);
create policy content_team_insert on public.content_items
  for insert with check (public.current_role() is not null);
create policy content_team_update on public.content_items
  for update using (public.current_role() is not null)
  with check (public.current_role() is not null);
create policy content_admin_delete on public.content_items
  for delete using (public.current_role() = 'admin');

-- Versions: team reads/creates; no updates or deletes.
create policy versions_team_read on public.content_versions
  for select using (public.current_role() is not null);
create policy versions_team_insert on public.content_versions
  for insert with check (public.current_role() is not null);

-- Media: public reads public bucket; team manages.
create policy media_public_read on public.media
  for select using (bucket = 'public');
create policy media_team_all on public.media
  for all using (public.current_role() is not null)
  with check (public.current_role() is not null);

-- Type tables: published rows are public through the parent item; team writes.
do $$
declare t text;
begin
  foreach t in array array['services','solutions','case_studies','blog_posts','team_members','testimonials','faqs','static_pages']
  loop
    execute format(
      'create policy %1$s_public_read on public.%1$s for select using (
         exists (select 1 from public.content_items c
                 where c.id = %1$s.content_item_id
                   and c.status = ''published'' and not c.noindex));',
      t);
    execute format(
      'create policy %1$s_team_all on public.%1$s for all
         using (public.current_role() is not null)
         with check (public.current_role() is not null);',
      t);
  end loop;
end $$;

-- Inquiries: Admin and Reviewer only. The public API uses the service role.
create policy inquiries_staff_read on public.inquiries
  for select using (public.current_role() in ('admin','reviewer'));
create policy inquiries_staff_update on public.inquiries
  for update using (public.current_role() in ('admin','reviewer'))
  with check (public.current_role() in ('admin','reviewer'));

-- Reports: Admin and Reviewer only, via signed URLs.
create policy reports_staff_all on public.reports
  for all using (public.current_role() in ('admin','reviewer'))
  with check (public.current_role() in ('admin','reviewer'));

-- Audit log: append-only; admins read.
create policy audit_admin_read on public.audit_log
  for select using (public.current_role() = 'admin');

-- Notifications: own rows.
create policy notifications_own on public.notifications
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Settings: public read (brand/contact), admin write.
create policy settings_public_read on public.site_settings
  for select using (true);
create policy settings_admin_write on public.site_settings
  for all using (public.current_role() = 'admin')
  with check (public.current_role() = 'admin');

-- Redirects: public read, admin write.
create policy redirects_public_read on public.redirects
  for select using (true);
create policy redirects_admin_write on public.redirects
  for all using (public.current_role() = 'admin')
  with check (public.current_role() = 'admin');
