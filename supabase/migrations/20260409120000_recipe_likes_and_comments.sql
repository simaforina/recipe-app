-- RecipeHub: recipe likes + comments
-- Run in Supabase SQL Editor (or supabase db push) after profiles + recipes exist.
-- Assumes recipes.user_id and profiles.id reference auth.users(id).

-- ---------------------------------------------------------------------------
-- recipe_likes: one row per user per recipe (toggle via insert/delete)
-- ---------------------------------------------------------------------------
create table if not exists public.recipe_likes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  recipe_id uuid not null references public.recipes (id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint recipe_likes_user_recipe_unique unique (user_id, recipe_id)
);

create index if not exists recipe_likes_recipe_id_idx on public.recipe_likes (recipe_id);
create index if not exists recipe_likes_user_id_idx on public.recipe_likes (user_id);

comment on table public.recipe_likes is 'One like per user per recipe; delete row to unlike.';

alter table public.recipe_likes enable row level security;

-- Public read so anonymous visitors can see like counts / lists (tighten if needed).
create policy "recipe_likes_select_public"
  on public.recipe_likes
  for select
  to anon, authenticated
  using (true);

create policy "recipe_likes_insert_owner"
  on public.recipe_likes
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "recipe_likes_delete_owner"
  on public.recipe_likes
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- recipe_comments: flat thread (no replies); extend with parent_id later if needed
-- ---------------------------------------------------------------------------
create table if not exists public.recipe_comments (
  id uuid primary key default gen_random_uuid(),
  recipe_id uuid not null references public.recipes (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  body text not null
    constraint recipe_comments_body_len check (
      char_length(trim(body)) between 1 and 4000
    ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists recipe_comments_recipe_created_idx
  on public.recipe_comments (recipe_id, created_at desc);

create index if not exists recipe_comments_user_id_idx on public.recipe_comments (user_id);

comment on table public.recipe_comments is 'Comments on recipes; author and recipe owner may delete (see RLS).';

alter table public.recipe_comments enable row level security;

create policy "recipe_comments_select_public"
  on public.recipe_comments
  for select
  to anon, authenticated
  using (true);

create policy "recipe_comments_insert_authenticated"
  on public.recipe_comments
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "recipe_comments_update_author"
  on public.recipe_comments
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (
    auth.uid() = user_id
    and char_length(trim(body)) between 1 and 4000
  );

-- Author or recipe owner can remove comments (moderation).
create policy "recipe_comments_delete_author_or_recipe_owner"
  on public.recipe_comments
  for delete
  to authenticated
  using (
    auth.uid() = user_id
    or auth.uid() = (select r.user_id from public.recipes r where r.id = recipe_id)
  );

-- Keep updated_at in sync on comment edits
create or replace function public.set_recipe_comments_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists recipe_comments_set_updated_at on public.recipe_comments;

create trigger recipe_comments_set_updated_at
  before update on public.recipe_comments
  for each row
  execute function public.set_recipe_comments_updated_at();
