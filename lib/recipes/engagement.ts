import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

export function engagementCountFromDb(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const n = Number(value);
    return Number.isFinite(n) ? n : 0;
  }
  return 0;
}

export async function fetchRecipeEngagementMap(
  supabase: SupabaseClient<Database>,
  recipeIds: string[],
): Promise<Map<string, { likes: number; comments: number }>> {
  const map = new Map<string, { likes: number; comments: number }>();
  if (recipeIds.length === 0) {
    return map;
  }

  const { data, error } = await supabase.rpc("get_recipe_engagement_counts", {
    recipe_ids: recipeIds,
  });

  if (error) {
    console.error("[fetchRecipeEngagementMap]", error.message);
    return map;
  }

  for (const row of data ?? []) {
    map.set(row.recipe_id, {
      likes: engagementCountFromDb(row.likes_count),
      comments: engagementCountFromDb(row.comments_count),
    });
  }

  return map;
}

export async function fetchLikedRecipeIdsForUser(
  supabase: SupabaseClient<Database>,
  userId: string,
  recipeIds: string[],
): Promise<Set<string>> {
  const liked = new Set<string>();
  if (recipeIds.length === 0) {
    return liked;
  }

  const { data, error } = await supabase
    .from("recipe_likes")
    .select("recipe_id")
    .eq("user_id", userId)
    .in("recipe_id", recipeIds);

  if (error) {
    console.error("[fetchLikedRecipeIdsForUser]", error.message);
    return liked;
  }

  for (const row of data ?? []) {
    liked.add(row.recipe_id);
  }

  return liked;
}
