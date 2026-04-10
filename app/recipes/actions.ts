"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { parseCreateRecipeForm } from "@/lib/recipes/recipe-input-schema";
import { createClient } from "@/lib/supabase/server";

export type CreateRecipeState = {
  ok?: boolean;
  id?: string;
  error?: string;
};

const recipeIdSchema = z.string().uuid("Invalid recipe id.");

export type UpdateRecipeState = CreateRecipeState;

export type DeleteRecipeState = {
  ok?: boolean;
  error?: string;
};

export async function createRecipeAction(
  _prev: CreateRecipeState,
  formData: FormData,
): Promise<CreateRecipeState> {
  const parsed = parseCreateRecipeForm(formData);
  if (!parsed.ok) {
    return { error: parsed.error };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be signed in to create a recipe." };
  }

  const d = parsed.data;

  const { data, error } = await supabase
    .from("recipes")
    .insert({
      title: d.title,
      description: d.description,
      ingredients: d.ingredients,
      steps: d.steps,
      image_url: d.image_url,
      tags: d.tags,
      user_id: user.id,
    })
    .select("id")
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/recipes", "layout");
  revalidatePath(`/recipes/${data.id}`);

  return { ok: true, id: data.id };
}

export async function updateRecipeAction(
  _prev: UpdateRecipeState,
  formData: FormData,
): Promise<UpdateRecipeState> {
  const idResult = recipeIdSchema.safeParse(formData.get("recipe_id"));
  if (!idResult.success) {
    return { error: idResult.error.issues[0]?.message ?? "Invalid recipe id." };
  }
  const recipeId = idResult.data;

  const parsed = parseCreateRecipeForm(formData);
  if (!parsed.ok) {
    return { error: parsed.error };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be signed in to update a recipe." };
  }

  const d = parsed.data;
  const updatedAt = new Date().toISOString();

  const { data, error } = await supabase
    .from("recipes")
    .update({
      title: d.title,
      description: d.description,
      ingredients: d.ingredients,
      steps: d.steps,
      image_url: d.image_url,
      tags: d.tags,
      updated_at: updatedAt,
    })
    .eq("id", recipeId)
    .eq("user_id", user.id)
    .select("id")
    .maybeSingle();

  if (error) {
    return { error: error.message };
  }
  if (!data) {
    return { error: "Recipe not found or you do not have permission to edit it." };
  }

  revalidatePath("/dashboard");
  revalidatePath("/recipes", "layout");
  revalidatePath(`/recipes/${data.id}`);

  return { ok: true, id: data.id };
}

export async function deleteRecipeAction(
  _prev: DeleteRecipeState,
  formData: FormData,
): Promise<DeleteRecipeState> {
  const idResult = recipeIdSchema.safeParse(formData.get("recipe_id"));
  if (!idResult.success) {
    return { error: idResult.error.issues[0]?.message ?? "Invalid recipe id." };
  }
  const recipeId = idResult.data;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be signed in to delete a recipe." };
  }

  const { data, error } = await supabase
    .from("recipes")
    .delete()
    .eq("id", recipeId)
    .eq("user_id", user.id)
    .select("id")
    .maybeSingle();

  if (error) {
    return { error: error.message };
  }
  if (!data) {
    return { error: "Recipe not found or you do not have permission to delete it." };
  }

  revalidatePath("/dashboard");
  revalidatePath("/recipes", "layout");

  return { ok: true };
}
