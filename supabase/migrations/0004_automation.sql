-- Automation: approvals queue, run log, integration registry
-- Date: 2026-12-15
-- Apply after 0003_leads.sql.

create type public.approval_status as enum
  ('pending','approved','rejected','executed','failed','cancelled');

create type public.run_status as enum
  ('running','success','failed','skipped');

create table public.approvals (
  id uuid primary key default gen_random_uuid(),
  kind text not null,                 -- outreach_email, proposal, marketing_post, deployment, payment_reminder, ...
  title text not null,
  summary text,
  payload jsonb not null default '{}',-- what will be done if approved
  status public.approval_status not null default 'pending',
  requested_by uuid references public.profiles(id),
  decided_by uuid references public.profiles(id),
  decided_at timestamptz,
  decision_note text,
  executed_at timestamptz,
  result jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index approvals_status_idx on public.approvals (status, created_at desc);
create index approvals_kind_idx on public.approvals (kind, status);

create table public.automation_runs (
  id uuid primary key default gen_random_uuid(),
  workflow text not null,            -- e.g. lead-audit, outreach-sequence, github-digest
  trigger text not null default 'schedule', -- schedule | manual | webhook
  status public.run_status not null default 'running',
  input jsonb,
  output jsonb,
  error text,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  duration_ms int,
  created_at timestamptz not null default now()
);

create index automation_runs_workflow_idx on public.automation_runs (workflow, started_at desc);
create index automation_runs_status_idx on public.automation_runs (status, started_at desc);

create table public.integrations (
  id uuid primary key default gen_random_uuid(),
  provider text not null unique,     -- github, gemini, openai, resend, n8n, pagespeed
  label text not null,
  status text not null default 'unconfigured', -- unconfigured | connected | error
  -- Configuration only. Secrets stay in environment variables.
  config jsonb not null default '{}',
  last_checked_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger approvals_touch before update on public.approvals
for each row execute function public.touch_updated_at();

create trigger integrations_touch before update on public.integrations
for each row execute function public.touch_updated_at();

alter table public.approvals enable row level security;
alter table public.automation_runs enable row level security;
alter table public.integrations enable row level security;

-- Approvals: staff can see; only admins decide. Requesters can create.
create policy approvals_staff_read on public.approvals
  for select using (public.current_role() in ('admin','reviewer'));

create policy approvals_staff_insert on public.approvals
  for insert with check (public.current_role() in ('admin','reviewer'));

create policy approvals_admin_update on public.approvals
  for update using (public.current_role() = 'admin')
  with check (public.current_role() = 'admin');

-- Automation runs: staff read; the service role writes.
create policy automation_runs_staff_read on public.automation_runs
  for select using (public.current_role() in ('admin','reviewer'));

-- Integrations: admins only.
create policy integrations_admin_all on public.integrations
  for all using (public.current_role() = 'admin')
  with check (public.current_role() = 'admin');

-- Seed the registry with known providers (no secrets).
insert into public.integrations (provider, label) values
  ('github', 'GitHub'),
  ('gemini', 'Google Gemini'),
  ('openai', 'OpenAI'),
  ('resend', 'Resend'),
  ('n8n', 'n8n'),
  ('pagespeed', 'PageSpeed Insights')
on conflict (provider) do nothing;
