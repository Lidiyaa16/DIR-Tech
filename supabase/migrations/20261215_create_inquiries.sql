create table if not exists public.inquiries (
  id uuid primary key,
  received_at timestamptz not null default now(),
  intent text not null,
  name text not null,
  company text,
  email text,
  phone text,
  service text,
  plan text,
  billing text,
  payment_method text,
  locale text not null,
  message text not null,
  consent boolean not null default false,
  status text not null default 'new',
  admin_note text,
  updated_at timestamptz
);

create index if not exists inquiries_received_at_idx on public.inquiries (received_at desc);
create index if not exists inquiries_status_idx on public.inquiries (status);
create index if not exists inquiries_intent_idx on public.inquiries (intent);
