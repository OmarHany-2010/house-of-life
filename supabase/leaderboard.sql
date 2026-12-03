-- Mastering SAT with Omar: public top-five leaderboard.
-- Run once in Supabase Dashboard -> SQL Editor -> New query.
-- All learners with correctly solved questions are considered; the API masks names before display.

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
