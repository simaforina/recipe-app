import type { Json } from "@/types/database";

/** Stored in `recipes.ingredients` (jsonb). */
export type RecipeIngredients = {
  items: Array<{ name: string; amount?: string }>;
};

/** Stored in `recipes.steps` (jsonb). */
export type RecipeSteps = {
  items: Array<{ text: string }>;
};

/** Initial values for the create/edit recipe form (from DB or defaults). */
export type RecipeFormInitial = {
  title: string;
  description: string | null;
  image_url: string | null;
  tags: string[] | null;
  ingredients: RecipeIngredients;
  steps: RecipeSteps;
};

export function parseRecipeIngredients(value: Json): RecipeIngredients {
  if (
    value &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    "items" in value &&
    Array.isArray((value as RecipeIngredients).items)
  ) {
    return value as RecipeIngredients;
  }
  return { items: [] };
}

export function parseRecipeSteps(value: Json): RecipeSteps {
  if (
    value &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    "items" in value &&
    Array.isArray((value as RecipeSteps).items)
  ) {
    return value as RecipeSteps;
  }
  return { items: [] };
}
