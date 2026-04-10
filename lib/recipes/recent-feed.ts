import { fetchLikedRecipeIdsForUser, fetchRecipeEngagementMap } from "@/lib/recipes/engagement";
import { createClient } from "@/lib/supabase/server";

/** Shown per “page” (3 columns × 3 rows). */
export const RECENT_RECIPES_PAGE_SIZE = 9;

/** PostgREST `.or()` breaks on commas; LIKE `%` / `_` are sanitized. */
const RECIPE_SEARCH_QUERY_MAX = 200;

export function sanitizeRecipeSearchQuery(raw: string): string {
  return raw
    .trim()
    .slice(0, RECIPE_SEARCH_QUERY_MAX)
    .replace(/\\/g, "")
    .replace(/,/g, " ")
    .replace(/[%_]/g, "")
    .replace(/"/g, "")
    .trim();
}

type RecipeFeedRow = {
  id: string;
  title: string;
  description: string | null;
  created_at: string;
  profiles: { username: string | null } | null;
};

export type RecentRecipeCard = {
  id: string;
  title: string;
  description: string | null;
  createdAt: string;
  authorUsername: string;
  likesCount: number;
  commentsCount: number;
  likedByMe: boolean;
};

/**
 * Latest recipes across all users, newest first.
 * Requires Supabase RLS (or policies) that allow `select` on `recipes` for authenticated users,
 * and `select` on joined `profiles` for author names.
 */
export async function getRecentRecipesBatch(offset: number): Promise<{
  items: RecentRecipeCard[];
  hasMore: boolean;
}> {
  const supabase = await createClient();
  const hi = offset + RECENT_RECIPES_PAGE_SIZE;

  const { data, error } = await supabase
    .from("recipes")
    .select(
      "id, title, description, created_at, profiles!recipes_user_id_fkey ( username )",
    )
    .order("created_at", { ascending: false })
    .range(offset, hi);

  if (error) {
    console.error("[getRecentRecipesBatch]", error.message);
    return { items: [], hasMore: false };
  }

  const rows = (data ?? []) as RecipeFeedRow[];
  const hasMore = rows.length > RECENT_RECIPES_PAGE_SIZE;
  const slice = hasMore ? rows.slice(0, RECENT_RECIPES_PAGE_SIZE) : rows;

  const ids = slice.map((r) => r.id);
  const engagement = await fetchRecipeEngagementMap(supabase, ids);
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const likedByMe = user ? await fetchLikedRecipeIdsForUser(supabase, user.id, ids) : new Set<string>();

  const items: RecentRecipeCard[] = slice.map((r) => {
    const e = engagement.get(r.id);
    return {
      id: r.id,
      title: r.title,
      description: r.description,
      createdAt: r.created_at,
      authorUsername: r.profiles?.username?.trim() || "Member",
      likesCount: e?.likes ?? 0,
      commentsCount: e?.comments ?? 0,
      likedByMe: likedByMe.has(r.id),
    };
  });

  return { items, hasMore };
}

/**
 * Search recipes by title or description (case-insensitive substring).
 */
export async function getSearchRecipesBatch(
  query: string,
  offset: number,
): Promise<{
  items: RecentRecipeCard[];
  hasMore: boolean;
}> {
  const q = sanitizeRecipeSearchQuery(query);
  if (!q) {
    return { items: [], hasMore: false };
  }

  const supabase = await createClient();
  const hi = offset + RECENT_RECIPES_PAGE_SIZE;
  const pattern = `%${q}%`;

  const { data, error } = await supabase
    .from("recipes")
    .select(
      "id, title, description, created_at, profiles!recipes_user_id_fkey ( username )",
    )
    .or(`title.ilike."${pattern}",description.ilike."${pattern}"`)
    .order("created_at", { ascending: false })
    .range(offset, hi);

  if (error) {
    console.error("[getSearchRecipesBatch]", error.message);
    return { items: [], hasMore: false };
  }

  const rows = (data ?? []) as RecipeFeedRow[];
  const hasMore = rows.length > RECENT_RECIPES_PAGE_SIZE;
  const slice = hasMore ? rows.slice(0, RECENT_RECIPES_PAGE_SIZE) : rows;

  const ids = slice.map((r) => r.id);
  const engagement = await fetchRecipeEngagementMap(supabase, ids);
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const likedByMe = user ? await fetchLikedRecipeIdsForUser(supabase, user.id, ids) : new Set<string>();

  const items: RecentRecipeCard[] = slice.map((r) => {
    const e = engagement.get(r.id);
    return {
      id: r.id,
      title: r.title,
      description: r.description,
      createdAt: r.created_at,
      authorUsername: r.profiles?.username?.trim() || "Member",
      likesCount: e?.likes ?? 0,
      commentsCount: e?.comments ?? 0,
      likedByMe: likedByMe.has(r.id),
    };
  });

  return { items, hasMore };
}
