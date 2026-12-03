-- House of Life learner activity tables.
-- Run this entire file in Supabase Dashboard -> SQL Editor -> New query.
create extension if not exists pgcrypto;

create table if not exists public.learners (
  session_id uuid primary key,
  display_name text not null check (char_length(display_name) between 2 and 60),
  started_at timestamptz not null default now(),
  last_seen timestamptz not null default now()
);

create table if not exists public.learner_attempts (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.learners(session_id) on delete cascade,
  question_id text not null check (char_length(question_id) between 1 and 100),
  choice text not null check (char_length(choice) between 1 and 20),
  correct boolean not null,
  attempt_number integer not null check (attempt_number between 1 and 20),
  created_at timestamptz not null default now(),
  unique (session_id, question_id, attempt_number)
);

create index if not exists learner_attempts_session_created_idx
  on public.learner_attempts (session_id, created_at desc);
create index if not exists learners_last_seen_idx
  on public.learners (last_seen desc);

alter table public.learners enable row level security;
alter table public.learner_attempts enable row level security;

-- The server-only Vercel API uses SUPABASE_SERVICE_ROLE_KEY.
-- RLS bypass does not replace SQL table privileges, so grant only the
-- operations used by the server endpoints. Do not grant these to anon/authenticated.
grant usage on schema public to service_role;
grant select, insert, update on table public.learners to service_role;
grant select, insert on table public.learner_attempts to service_role;

-- Intentionally create no anon/authenticated policies.
-- Browser clients cannot read or write these tables. The private Vercel
-- API uses the server-only SUPABASE_SERVICE_ROLE_KEY.


-- Keep the legacy preference column for compatibility; public ranking no longer uses it.
alter table public.learners
  add column if not exists leaderboard_opt_in boolean not null default false;

create index if not exists learners_leaderboard_opt_in_idx
  on public.learners (leaderboard_opt_in)
  where leaderboard_opt_in = true;

create or replace function public.get_public_leaderboard_candidates()
returns table (
  display_name text,
  correct_answers bigint
)
language sql
stable
security definer
set search_path = public
as $function$
  select
    learner.display_name,
    count(distinct attempt.question_id) filter (where attempt.correct) as correct_answers
  from public.learners as learner
  inner join public.learner_attempts as attempt
    on attempt.session_id = learner.session_id
  group by learner.session_id, learner.display_name
  having count(distinct attempt.question_id) filter (where attempt.correct) > 0
  order by correct_answers desc, learner.display_name asc, learner.session_id asc;
$function$;

revoke all on function public.get_public_leaderboard_candidates() from public;
revoke all on function public.get_public_leaderboard_candidates() from anon;
revoke all on function public.get_public_leaderboard_candidates() from authenticated;
grant execute on function public.get_public_leaderboard_candidates() to service_role;

-- Host-only removal: deleting the parent learner cascades to their attempts.
create or replace function public.remove_learner_session(p_session_id uuid)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
begin
  delete from public.learners where session_id = p_session_id;
  return found;
end;
$function$;

revoke all on function public.remove_learner_session(uuid) from public;
revoke all on function public.remove_learner_session(uuid) from anon;
revoke all on function public.remove_learner_session(uuid) from authenticated;
grant execute on function public.remove_learner_session(uuid) to service_role;
