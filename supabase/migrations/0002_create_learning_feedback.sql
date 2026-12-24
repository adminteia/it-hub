-- Learning feedback for nxthop.io lessons and certifications.
-- RLS is enabled with no public policies so anon/authenticated clients cannot
-- read or write rows. Server-side requests using the service role bypass RLS.

create table if not exists public.learning_feedback (
  id uuid primary key default gen_random_uuid(),
  content_type text not null check (content_type in ('lesson', 'certification')),
  slug text not null check (char_length(slug) between 1 and 120),
  helpful boolean not null,
  note text check (note is null or char_length(note) <= 1000),
  created_at timestamptz not null default now()
);

create index if not exists learning_feedback_content_idx
  on public.learning_feedback (content_type, slug, created_at desc);

alter table public.learning_feedback enable row level security;

-- Data API access is grant-based: new public tables are not auto-exposed.
-- Keep the table unreachable to public roles; allow the service role to insert.
revoke all on table public.learning_feedback from anon, authenticated;
grant insert, select on table public.learning_feedback to service_role;
