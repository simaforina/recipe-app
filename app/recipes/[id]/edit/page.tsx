import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { RecipeCreateForm } from "@/components/recipes/recipe-create-form";
import { getSafeRedirectPath } from "@/lib/auth/paths";
import { parseRecipeIngredients, parseRecipeSteps, type RecipeFormInitial } from "@/lib/recipes/types";
import { createClient } from "@/lib/supabase/server";
import { getUser } from "@/lib/supabase/get-user";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const { data: recipe } = await supabase.from("recipes").select("title").eq("id", id).maybeSingle();

  if (!recipe) {
    return { title: "Edit recipe — RecipeHub" };
  }

  return {
    title: `Edit: ${recipe.title} — RecipeHub`,
    description: `Edit ${recipe.title}`,
  };
}

export default async function EditRecipePage({ params }: Props) {
  const { id } = await params;
  const user = await getUser();
  if (!user) {
    redirect(`/login?next=${encodeURIComponent(getSafeRedirectPath(`/recipes/${id}/edit`))}`);
  }

  const supabase = await createClient();
  const { data: recipe } = await supabase.from("recipes").select("*").eq("id", id).maybeSingle();

  if (!recipe) {
    notFound();
  }

  if (recipe.user_id !== user.id) {
    redirect(`/recipes/${id}`);
  }

  const ingredients = parseRecipeIngredients(recipe.ingredients);
  const steps = parseRecipeSteps(recipe.steps);

  const initial: RecipeFormInitial = {
    title: recipe.title,
    description: recipe.description,
    image_url: recipe.image_url,
    tags: recipe.tags,
    ingredients,
    steps,
  };

  return (
    <main className="flex-1 bg-white px-4 py-12 dark:bg-[var(--background)] sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto w-full max-w-2xl">
        <nav className="mb-8 text-sm font-medium text-slate-500 dark:text-slate-400" aria-label="Breadcrumb">
          <Link href="/dashboard" className="text-[var(--recipehub-primary)] hover:underline">
            Dashboard
          </Link>
          <span className="mx-2" aria-hidden>
            /
          </span>
          <Link href={`/recipes/${recipe.id}`} className="text-[var(--recipehub-primary)] hover:underline">
            {recipe.title}
          </Link>
          <span className="mx-2" aria-hidden>
            /
          </span>
          <span className="text-slate-700 dark:text-slate-300">Edit</span>
        </nav>
        <p className="recipehub-eyebrow">Recipes</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--recipehub-primary)] sm:text-4xl">
          Edit recipe
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          Update details below — changes apply as soon as you save.
        </p>
        <div className="mt-10">
          <RecipeCreateForm recipeId={recipe.id} initial={initial} />
        </div>
      </div>
    </main>
  );
}
