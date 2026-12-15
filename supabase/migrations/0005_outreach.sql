-- Outreach automation
-- Date: 2026-12-15
-- Apply after 0004_automation.sql.

alter table public.leads
  add column if not exists score int not null default 0,
  add column if not exists score_reasons jsonb not null default '[]',
  add column if not exists audit jsonb,
  add column if not exists last_contacted_at timestamptz;

create type public.outreach_status as enum
  ('draft','pending_approval','approved','sent','failed','skipped','replied');

create table public.outreach_messages (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  step int not null default 0,
  channel text not null default 'email',
  to_email text,
  subject text,
  body text,
  status public.outreach_status not null default 'draft',
  approval_id uuid references public.approvals(id) on delete set null,
  provider_id text,
  error text,
  sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- One message per lead per sequence step: no duplicates.
create unique index outreach_unique_step
  on public.outreach_messages (lead_id, step);

create index outreach_status_idx
  on public.outreach_messages (status, created_at desc);

create trigger outreach_touch before update on public.outreach_messages
for each row execute function public.touch_updated_at();

alter table public.outreach_messages enable row level security;

create policy outreach_staff_read on public.outreach_messages
  for select using (public.current_role() in ('admin','reviewer'));

create policy outreach_staff_insert on public.outreach_messages
  for insert with check (public.current_role() in ('admin','reviewer'));

create policy outreach_admin_update on public.outreach_messages
  for update using (public.current_role() = 'admin')
  with check (public.current_role() = 'admin');
