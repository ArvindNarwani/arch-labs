-- Reports storage and permissions
-- Date: 2026-12-12
-- Apply after 0001_init.sql.

-- Buckets: private reports, public media (images used by the public site).
insert into storage.buckets (id, name, public)
values ('reports', 'reports', false), ('media', 'media', true)
on conflict (id) do nothing;

-- Align reports RLS with the permission matrix in docs/CONTENT-MODEL.md:
--   team members: upload and see their own
--   admin/reviewer: read all, review
--   admin: delete
drop policy if exists reports_staff_all on public.reports;

create policy reports_read on public.reports
  for select using (
    public.current_role() in ('admin','reviewer')
    or uploaded_by = auth.uid()
  );

create policy reports_insert on public.reports
  for insert with check (
    public.current_role() is not null
    and uploaded_by = auth.uid()
  );

create policy reports_review on public.reports
  for update using (public.current_role() in ('admin','reviewer'))
  with check (public.current_role() in ('admin','reviewer'));

create policy reports_delete on public.reports
  for delete using (public.current_role() = 'admin');

-- No anonymous or authenticated policies are added on storage.objects for the
-- private bucket: uploads and signed URLs go through the server-side service
-- role only. The public media bucket is served through its public URL.
