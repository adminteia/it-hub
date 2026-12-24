-- Waitlist emails for nxthop.io.
-- RLS is enabled with no public policies so anon/authenticated clients cannot
-- read or write rows. Server-side requests using the service role bypass RLS.

create table public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.waitlist enable row level security;

-- Data API access is grant-based: new public tables are not auto-exposed.
-- Keep the table unreachable to public roles; allow the service role to insert.
revoke all on table public.waitlist from anon, authenticated;
grant insert, select on table public.waitlist to service_role;
