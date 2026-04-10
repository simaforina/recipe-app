"use server";

import {
  getRecentRecipesBatch,
  getSearchRecipesBatch,
  sanitizeRecipeSearchQuery,
  type RecentRecipeCard,
} from "@/lib/recipes/recent-feed";
import { getUser } from "@/lib/supabase/get-user";

export async function loadMoreRecentRecipesAction(offset: number): Promise<{
  items: RecentRecipeCard[];
  hasMore: boolean;
}> {
  const user = await getUser();
  if (!user) {
    return { items: [], hasMore: false };
  }

  const safe = Number.isFinite(offset) ? Math.max(0, Math.floor(offset)) : 0;
  return getRecentRecipesBatch(safe);
}

export async function loadMoreSearchRecipesAction(
  query: string,
  offset: number,
): Promise<{
  items: RecentRecipeCard[];
  hasMore: boolean;
}> {
  const user = await getUser();
  if (!user) {
    return { items: [], hasMore: false };
  }

  const q = sanitizeRecipeSearchQuery(query);
  if (!q) {
    return { items: [], hasMore: false };
  }

  const safe = Number.isFinite(offset) ? Math.max(0, Math.floor(offset)) : 0;
  return getSearchRecipesBatch(q, safe);
}
