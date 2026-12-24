-- Published career-changer portfolios for nxthop.io.
-- RLS is enabled with no public policies so anon/authenticated clients cannot
-- read or write rows. Server-side requests using the service role bypass RLS.

create table public.portfolios (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  data jsonb not null,
  score integer not null,
  grade text not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.portfolios enable row level security;

-- Data API access is grant-based: new public tables are not auto-exposed.
-- Keep the table unreachable to public roles; allow the service role to insert and read.
revoke all on table public.portfolios from anon, authenticated;
grant insert, select on table public.portfolios to service_role;
