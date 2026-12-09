-- Classifica dell'allenamento (da eseguire una volta in Supabase → SQL Editor → Run)

-- 1) due colonne nuove: partita in allenamento sì/no, e quanti errori
alter table public.scores add column if not exists easy boolean not null default false;
alter table public.scores add column if not exists errs smallint not null default 0 check (errs between 0 and 1000);

-- 2) la classifica generale "normale" ignora le partite di allenamento
create or replace function public.campaign_board(p_camp text)
returns table(name text, total bigint, chapters bigint, bosses bigint, stars bigint)
language sql stable
set search_path = public
as $$
  select (array_agg(t.n order by t.last desc))[1], sum(t.best), count(*), count(*) filter (where t.w), sum(t.st)
  from (
    select lower(s.name) as k, s.ch, max(s.score) as best, bool_or(s.won) as w,
           coalesce(max(s.stars) filter (where s.won), 0) as st, max(s.created_at) as last,
           (array_agg(s.name order by s.created_at desc))[1] as n
    from public.scores s
    where s.camp = p_camp and s.ch >= 0 and not s.easy
    group by 1, 2
  ) t
  group by t.k
  order by 2 desc, max(t.last) asc
  limit 200;
$$;

-- 3) classifica generale dell'allenamento: più capitoli completati, poi meno errori in totale
create or replace function public.training_board(p_camp text)
returns table(name text, chapters bigint, errs bigint)
language sql stable
set search_path = public
as $$
  select (array_agg(t.n order by t.last desc))[1], count(*), sum(t.e)
  from (
    select lower(s.name) as k, s.ch, min(s.errs) as e, max(s.created_at) as last,
           (array_agg(s.name order by s.created_at desc))[1] as n
    from public.scores s
    where s.camp = p_camp and s.ch >= 0 and s.easy and s.won
    group by 1, 2
  ) t
  group by t.k
  order by 2 desc, 3 asc, max(t.last) asc
  limit 200;
$$;

grant execute on function public.campaign_board(text) to anon, authenticated;
grant execute on function public.training_board(text) to anon, authenticated;
