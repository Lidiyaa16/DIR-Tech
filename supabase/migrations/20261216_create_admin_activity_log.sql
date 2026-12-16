begin;

create table if not exists public.admin_activity_log (
  id bigint generated always as identity primary key,
  occurred_at timestamptz not null default now(),
  actor text not null,
  action text not null,
  inquiry_id uuid,
  details jsonb not null default '{}'::jsonb
);

create index if not exists admin_activity_log_occurred_at_idx
  on public.admin_activity_log (occurred_at desc);
create index if not exists admin_activity_log_inquiry_id_idx
  on public.admin_activity_log (inquiry_id);

alter table public.inquiries enable row level security;
alter table public.admin_activity_log enable row level security;

revoke all privileges on table public.inquiries, public.admin_activity_log
  from public, anon, authenticated, service_role;

grant select, insert, update, delete on table public.inquiries to postgres;
grant insert on table public.admin_activity_log to postgres;
grant usage, select on sequence public.admin_activity_log_id_seq to postgres;

drop policy if exists deny_client_access_inquiries on public.inquiries;
create policy deny_client_access_inquiries
  on public.inquiries
  as permissive
  for all
  to anon, authenticated
  using (false)
  with check (false);

drop policy if exists deny_client_access_admin_activity_log on public.admin_activity_log;
create policy deny_client_access_admin_activity_log
  on public.admin_activity_log
  as permissive
  for all
  to anon, authenticated
  using (false)
  with check (false);

commit;
