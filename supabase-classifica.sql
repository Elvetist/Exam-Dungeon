-- Classifica di Aula Arena / Exam Dungeon
-- Incolla tutto in Supabase → SQL Editor → New query → Run.

create table if not exists public.scores (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  name        text     not null check (char_length(name) between 1 and 16 and name !~ '[<>]'),
  camp        text     not null check (camp in ('bwl','eu','welt')),
  ch          smallint not null check (ch between -1 and 40),
  score       integer  not null check (score between 0 and 1000000),
  stars       smallint not null default 0 check (stars between 0 and 3),
  correct     smallint not null check (correct between 0 and 1000),
  answered    smallint not null check (answered between 1 and 1000),
  cls         text     check (char_length(cls) <= 12),
  won         boolean  not null default false,
  check (correct <= answered)
);

create index if not exists scores_board on public.scores (camp, ch, score desc);

-- Sicurezza: chiunque può leggere e aggiungere punteggi,
-- ma nessuno può modificarli o cancellarli (lo puoi fare solo tu dal pannello Supabase).
alter table public.scores enable row level security;

drop policy if exists "leggi classifica" on public.scores;
create policy "leggi classifica" on public.scores
  for select to anon, authenticated using (true);

drop policy if exists "aggiungi punteggio" on public.scores;
create policy "aggiungi punteggio" on public.scores
  for insert to anon, authenticated with check (true);

grant select, insert on public.scores to anon, authenticated;

-- Classifica generale della campagna: somma del miglior punteggio di ogni giocatore in ogni capitolo
-- (i "capitoli misti" non contano, per non sommare due volte le stesse domande).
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
    where s.camp = p_camp and s.ch >= 0
    group by 1, 2
  ) t
  group by t.k
  order by 2 desc, max(t.last) asc
  limit 200;
$$;

grant execute on function public.campaign_board(text) to anon, authenticated;
