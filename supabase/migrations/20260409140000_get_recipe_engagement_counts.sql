-- Batch like/comment counts for feed, dashboard, and detail pages.
create or replace function public.get_recipe_engagement_counts(recipe_ids uuid[])
returns table (recipe_id uuid, likes_count bigint, comments_count bigint)
language sql
stable
security invoker
set search_path = public
as $$
  with ids as (
    select unnest(recipe_ids) as id
  ),
  like_totals as (
    select l.recipe_id, count(*)::bigint as cnt
    from public.recipe_likes l
    where l.recipe_id = any(recipe_ids)
    group by l.recipe_id
  ),
  comment_totals as (
    select c.recipe_id, count(*)::bigint as cnt
    from public.recipe_comments c
    where c.recipe_id = any(recipe_ids)
    group by c.recipe_id
  )
  select
    ids.id as recipe_id,
    coalesce(like_totals.cnt, 0) as likes_count,
    coalesce(comment_totals.cnt, 0) as comments_count
  from ids
  left join like_totals on like_totals.recipe_id = ids.id
  left join comment_totals on comment_totals.recipe_id = ids.id
$$;

grant execute on function public.get_recipe_engagement_counts(uuid[]) to anon, authenticated;

comment on function public.get_recipe_engagement_counts(uuid[]) is
  'Returns like and comment counts per recipe id (including zeros for ids with no rows).';
