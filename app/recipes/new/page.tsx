import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { RecipeCreateForm } from "@/components/recipes/recipe-create-form";
import { getSafeRedirectPath } from "@/lib/auth/paths";
import { getUser } from "@/lib/supabase/get-user";

export const metadata: Metadata = {
  title: "New recipe — RecipeHub",
  description: "Create a new recipe",
};

export default async function NewRecipePage() {
  const user = await getUser();
  if (!user) {
    redirect(`/login?next=${encodeURIComponent(getSafeRedirectPath("/recipes/new"))}`);
  }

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
          <span className="text-slate-700 dark:text-slate-300">New recipe</span>
        </nav>
        <p className="recipehub-eyebrow">Recipes</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--recipehub-primary)] sm:text-4xl">
          New recipe
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          Add a title, ingredients, and steps. You can refine everything later from the recipe page.
        </p>
        <div className="mt-10">
          <RecipeCreateForm />
        </div>
      </div>
    </main>
  );
}
