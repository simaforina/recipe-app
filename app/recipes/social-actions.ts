"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const recipeIdSchema = z.string().uuid("Invalid recipe id.");
const commentIdSchema = z.string().uuid("Invalid comment id.");

const commentBodySchema = z.string().trim().min(1, "Write something first.").max(4000, "Comment is too long.");

export type SocialActionState = {
  ok?: boolean;
  error?: string;
};

export async function toggleRecipeLikeAction(recipeId: string): Promise<{ ok: boolean; error?: string }> {
  const idResult = recipeIdSchema.safeParse(recipeId);
  if (!idResult.success) {
    return { ok: false, error: idResult.error.issues[0]?.message ?? "Invalid recipe." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, error: "Sign in to like recipes." };
  }

  const { data: existing, error: findError } = await supabase
    .from("recipe_likes")
    .select("id")
    .eq("recipe_id", idResult.data)
    .eq("user_id", user.id)
    .maybeSingle();

  if (findError) {
    return { ok: false, error: findError.message };
  }

  if (existing) {
    const { error } = await supabase.from("recipe_likes").delete().eq("id", existing.id);
    if (error) {
      return { ok: false, error: error.message };
    }
  } else {
    const { error } = await supabase.from("recipe_likes").insert({
      recipe_id: idResult.data,
      user_id: user.id,
    });
    if (error) {
      return { ok: false, error: error.message };
    }
  }

  revalidatePath("/");
  revalidatePath(`/recipes/${idResult.data}`);
  revalidatePath("/dashboard");

  return { ok: true };
}

export async function addRecipeCommentAction(_prev: SocialActionState, formData: FormData): Promise<SocialActionState> {
  const recipeResult = recipeIdSchema.safeParse(formData.get("recipe_id"));
  if (!recipeResult.success) {
    return { error: recipeResult.error.issues[0]?.message ?? "Invalid recipe." };
  }

  const bodyResult = commentBodySchema.safeParse(formData.get("body"));
  if (!bodyResult.success) {
    return { error: bodyResult.error.issues[0]?.message ?? "Invalid comment." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Sign in to comment." };
  }

  const { error } = await supabase.from("recipe_comments").insert({
    recipe_id: recipeResult.data,
    user_id: user.id,
    body: bodyResult.data,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath(`/recipes/${recipeResult.data}`);
  revalidatePath("/dashboard");

  return { ok: true };
}

export async function deleteRecipeCommentAction(
  _prev: SocialActionState,
  formData: FormData,
): Promise<SocialActionState> {
  const commentResult = commentIdSchema.safeParse(formData.get("comment_id"));
  if (!commentResult.success) {
    return { error: commentResult.error.issues[0]?.message ?? "Invalid comment." };
  }

  const recipeResult = recipeIdSchema.safeParse(formData.get("recipe_id"));
  if (!recipeResult.success) {
    return { error: recipeResult.error.issues[0]?.message ?? "Invalid recipe." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Sign in to delete comments." };
  }

  const { data, error } = await supabase
    .from("recipe_comments")
    .delete()
    .eq("id", commentResult.data)
    .eq("recipe_id", recipeResult.data)
    .select("id")
    .maybeSingle();

  if (error) {
    return { error: error.message };
  }
  if (!data) {
    return { error: "Comment not found or you do not have permission to remove it." };
  }

  revalidatePath("/");
  revalidatePath(`/recipes/${recipeResult.data}`);
  revalidatePath("/dashboard");

  return { ok: true };
}
