import { fetchRecipeEngagementMap } from "@/lib/recipes/engagement";
import { createClient } from "@/lib/supabase/server";

const MAX_LIKERS_LIST = 120;

type CommentRow = {
  id: string;
  recipe_id: string;
  user_id: string;
  body: string;
  created_at: string;
  updated_at: string;
  profiles: { username: string | null } | null;
};

type LikerRow = {
  user_id: string;
  created_at: string;
  profiles: { username: string | null } | null;
};

export type RecipeCommentWithAuthor = {
  id: string;
  recipeId: string;
  userId: string;
  body: string;
  createdAt: string;
  updatedAt: string;
  authorUsername: string;
};

export type RecipeLiker = {
  userId: string;
  username: string;
  likedAt: string;
};

export type RecipeSocialBundle = {
  likesCount: number;
  commentsCount: number;
  likedByMe: boolean;
  comments: RecipeCommentWithAuthor[];
  likers: RecipeLiker[];
};

export async function getRecipeSocialBundle(
  recipeId: string,
  options: { isOwner: boolean },
): Promise<RecipeSocialBundle> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const engagementMap = await fetchRecipeEngagementMap(supabase, [recipeId]);
  const engagement = engagementMap.get(recipeId) ?? { likes: 0, comments: 0 };

  const likersPromise = options.isOwner
    ? supabase
        .from("recipe_likes")
        .select("user_id, created_at, profiles!recipe_likes_user_id_fkey ( username )")
        .eq("recipe_id", recipeId)
        .order("created_at", { ascending: true })
        .limit(MAX_LIKERS_LIST)
    : Promise.resolve({ data: [] as LikerRow[], error: null });

  const commentsPromise = supabase
    .from("recipe_comments")
    .select("id, recipe_id, user_id, body, created_at, updated_at, profiles!recipe_comments_user_id_fkey ( username )")
    .eq("recipe_id", recipeId)
    .order("created_at", { ascending: false });

  const myLikePromise = user
    ? supabase.from("recipe_likes").select("id").eq("recipe_id", recipeId).eq("user_id", user.id).maybeSingle()
    : Promise.resolve({ data: null as { id: string } | null });

  const [likersResult, commentsResult, myLike] = await Promise.all([likersPromise, commentsPromise, myLikePromise]);

  if (likersResult.error) {
    console.error("[getRecipeSocialBundle] likers", likersResult.error.message);
  }
  if (commentsResult.error) {
    console.error("[getRecipeSocialBundle] comments", commentsResult.error.message);
  }

  const rawLikers = (likersResult.data ?? []) as LikerRow[];
  const likers: RecipeLiker[] = options.isOwner
    ? rawLikers.map((row) => ({
        userId: row.user_id,
        username: row.profiles?.username?.trim() || "Member",
        likedAt: row.created_at,
      }))
    : [];

  const rawComments = (commentsResult.data ?? []) as CommentRow[];
  const comments: RecipeCommentWithAuthor[] = rawComments.map((row) => ({
    id: row.id,
    recipeId: row.recipe_id,
    userId: row.user_id,
    body: row.body,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    authorUsername: row.profiles?.username?.trim() || "Member",
  }));

  return {
    likesCount: engagement.likes,
    commentsCount: engagement.comments,
    likedByMe: Boolean(user && myLike.data),
    comments,
    likers,
  };
}
