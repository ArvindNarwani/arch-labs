-- Outbound leads pipeline
-- Date: 2026-12-15
-- Apply after 0001_init.sql (and 0002).

create type public.lead_status as enum
  ('new','contacted','replied','qualified','won','lost','no_response');

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  contact_name text,
  role text,
  email text,
  phone text,
  linkedin text,
  website text,
  segment text,
  channel text,
  offer text,
  status public.lead_status not null default 'new',
  next_step text,
  next_step_at date,
  notes text,
  owner_id uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index leads_status_idx on public.leads (status, created_at desc);
create index leads_next_step_idx on public.leads (next_step_at)
  where next_step_at is not null;

create trigger leads_touch before update on public.leads
for each row execute function public.touch_updated_at();

alter table public.leads enable row level security;

-- Outbound prospects are business-development data: Admin and Reviewer only.
create policy leads_staff_read on public.leads
  for select using (public.current_role() in ('admin','reviewer'));

create policy leads_staff_insert on public.leads
  for insert with check (public.current_role() in ('admin','reviewer'));

create policy leads_staff_update on public.leads
  for update using (public.current_role() in ('admin','reviewer'))
  with check (public.current_role() in ('admin','reviewer'));

create policy leads_admin_delete on public.leads
  for delete using (public.current_role() = 'admin');
