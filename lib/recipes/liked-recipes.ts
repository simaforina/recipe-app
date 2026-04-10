import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

const SAVED_RECIPES_LIMIT = 60;

type LikeRow = {
  created_at: string;
  recipes: {
    id: string;
    title: string;
    created_at: string;
    profiles: { username: string | null } | null;
  } | null;
};

export type SavedRecipeListItem = {
  id: string;
  title: string;
  likedAt: string;
  authorUsername: string;
};

/**
 * Recipes the user has liked, most recently liked first.
 */
export async function getSavedRecipesForUser(
  supabase: SupabaseClient<Database>,
  userId: string,
): Promise<SavedRecipeListItem[]> {
  const { data, error } = await supabase
    .from("recipe_likes")
    .select(
      "created_at, recipes ( id, title, created_at, profiles!recipes_user_id_fkey ( username ) )",
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(SAVED_RECIPES_LIMIT);

  if (error) {
    console.error("[getSavedRecipesForUser]", error.message);
    return [];
  }

  const rows = (data ?? []) as LikeRow[];
  const items: SavedRecipeListItem[] = [];

  for (const row of rows) {
    const recipe = row.recipes;
    if (!recipe) continue;
    items.push({
      id: recipe.id,
      title: recipe.title,
      likedAt: row.created_at,
      authorUsername: recipe.profiles?.username?.trim() || "Member",
    });
  }

  return items;
}
