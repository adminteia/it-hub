-- Optional quiz results for nxthop.io.
-- RLS is enabled with no public policies so anon/authenticated clients cannot
-- read or write rows. Server-side requests using the service role bypass RLS.

create table if not exists public.quiz_results (
  id uuid primary key default gen_random_uuid(),
  matched_path text not null check (char_length(matched_path) between 1 and 80),
  runner_up_paths text[] not null default '{}',
  scores jsonb not null,
  answers jsonb not null,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists quiz_results_matched_path_idx
  on public.quiz_results (matched_path, created_at desc);

alter table public.quiz_results enable row level security;

-- Data API access is grant-based: new public tables are not auto-exposed.
-- Keep the table unreachable to public roles; allow the service role to insert and read.
revoke all on table public.quiz_results from anon, authenticated;
grant insert, select on table public.quiz_results to service_role;
