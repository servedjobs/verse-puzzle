-- PrayerChair group games: Trivia and Word Hunt for 3 to 8 players. Run after pc_multiplayer.sql.
-- Adds one column to pc_games and four functions. Old app versions never see group games:
-- their kinds start with "g:" and the old pc_games list only shows p1/p2 games of the plain kinds.
-- Safe to run more than once.

alter table public.pc_games add column if not exists players uuid[];
create index if not exists pc_games_players on public.pc_games using gin (players);

-- One group game, shaped for the app: the row plus everyone's names.
create or replace function public.pc_group_row(p_game uuid) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('id', g.id, 'kind', g.kind, 'p1', g.p1, 'players', g.players, 'state', g.state,
    'status', g.status, 'winner', g.winner, 'updated_at', g.updated_at,
    'names', (select json_object_agg(pl.id, pl.name) from public.pc_players pl where pl.id = any(g.players)))
  from public.pc_games g where g.id = p_game;
$$;

create or replace function public.pc_new_group(p uuid, s text, p_friends uuid[], p_kind text, p_state jsonb) returns json
language plpgsql security definer set search_path = public as $$
#variable_conflict use_variable
declare fr uuid[]; gid uuid;
begin
  if not public.pc_ok(p, s) then raise exception 'denied'; end if;
  fr := array(select distinct x from unnest(coalesce(p_friends, '{}'::uuid[])) x where x <> p);
  if cardinality(fr) < 2 then raise exception 'Pick at least 2 friends.'; end if;
  if cardinality(fr) > 7 then raise exception 'A group can have up to 8 players.'; end if;
  if exists(select 1 from unnest(fr) x where not exists(select 1 from public.pc_friends f where f.a = p and f.b = x)) then
    raise exception 'not friends'; end if;
  if (select count(*) from public.pc_games g where g.p1 = p and g.kind like 'g:%' and g.created_at > now() - interval '1 day') >= 30 then
    raise exception 'You have started a lot of group games today. Come back tomorrow.'; end if;
  insert into public.pc_games(kind, p1, p2, state, turn, players)
    values ('g:' || left(coalesce(p_kind, ''), 18), p, fr[1], coalesce(p_state, '{}'::jsonb), null, array[p] || fr)
    returning id into gid;
  return public.pc_group_row(gid);
end $$;

create or replace function public.pc_group_games(p uuid, s text) returns json
language plpgsql security definer set search_path = public as $$
#variable_conflict use_variable
begin
  if not public.pc_ok(p, s) then raise exception 'denied'; end if;
  return coalesce((select json_agg(public.pc_group_row(t.id) order by t.updated_at desc) from (
    select g.id, g.updated_at from public.pc_games g
    where p = any(g.players) and g.kind like 'g:%' order by g.updated_at desc limit 30) t), '[]'::json);
end $$;

-- Ranks whoever has played: higher score first, then less time. A tie for first means no winner.
create or replace function public.pc_group_settle(p_game uuid) returns void
language plpgsql security definer set search_path = public as $$
declare a record; b record;
begin
  select key::uuid as id, (value->>'score')::numeric as sc, coalesce((value->>'ms')::numeric, 0) as ms into a
    from public.pc_games g, jsonb_each(g.state->'r') where g.id = p_game order by 2 desc, 3 asc limit 1;
  select sc, ms into b from (select (value->>'score')::numeric as sc, coalesce((value->>'ms')::numeric, 0) as ms
    from public.pc_games g, jsonb_each(g.state->'r') where g.id = p_game order by 1 desc, 2 asc offset 1 limit 1) z;
  update public.pc_games set status = 'done', turn = null, updated_at = now(),
    winner = case when b.sc is not null and b.sc = a.sc and b.ms = a.ms then null else a.id end
    where id = p_game;
end $$;

-- Save my round. When everyone has played, the game finishes and the winner is set.
create or replace function public.pc_group_play(p uuid, s text, p_game uuid, p_result jsonb) returns json
language plpgsql security definer set search_path = public as $$
#variable_conflict use_variable
declare g public.pc_games; n int;
begin
  if not public.pc_ok(p, s) then raise exception 'denied'; end if;
  if p_result is null or coalesce(jsonb_typeof(p_result->'score'), '') <> 'number' then raise exception 'bad result'; end if;
  select * into g from public.pc_games where id = p_game and p = any(players) for update;
  if g.id is null then raise exception 'not found'; end if;
  if g.status <> 'active' then raise exception 'This game is already finished.'; end if;
  if coalesce(g.state->'r', '{}'::jsonb) ? p::text then raise exception 'You already played this round.'; end if;
  update public.pc_games set updated_at = now(),
    state = jsonb_set(coalesce(state, '{}'::jsonb) || jsonb_build_object('r', coalesce(state->'r', '{}'::jsonb)),
                      array['r', p::text], p_result, true)
    where id = g.id returning * into g;
  select count(*) into n from jsonb_object_keys(g.state->'r');
  if n >= cardinality(g.players) then perform public.pc_group_settle(g.id); end if;
  return public.pc_group_row(g.id);
end $$;

-- The person who started the game can close it early once at least two people have played.
create or replace function public.pc_group_end(p uuid, s text, p_game uuid) returns json
language plpgsql security definer set search_path = public as $$
#variable_conflict use_variable
declare g public.pc_games;
begin
  if not public.pc_ok(p, s) then raise exception 'denied'; end if;
  select * into g from public.pc_games where id = p_game and p1 = p and kind like 'g:%' for update;
  if g.id is null then raise exception 'Only the person who started the game can end it.'; end if;
  if g.status <> 'active' then return public.pc_group_row(g.id); end if;
  if (select count(*) from jsonb_object_keys(coalesce(g.state->'r', '{}'::jsonb))) < 2 then
    raise exception 'At least two people need to play first.'; end if;
  perform public.pc_group_settle(g.id);
  return public.pc_group_row(g.id);
end $$;

revoke all on function public.pc_group_row(uuid), public.pc_group_settle(uuid) from public, anon, authenticated;
grant execute on function public.pc_new_group(uuid, text, uuid[], text, jsonb), public.pc_group_games(uuid, text),
  public.pc_group_play(uuid, text, uuid, jsonb), public.pc_group_end(uuid, text, uuid) to anon, authenticated;
