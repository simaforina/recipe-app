import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RecipeCommentsBlock } from "@/components/recipes/recipe-comments-block";
import { RecipeDeleteControl } from "@/components/recipes/recipe-delete-form";
import { RecipeLikeButton } from "@/components/recipes/recipe-like-button";
import { RecipeOwnerSocialPanel } from "@/components/recipes/recipe-owner-social-panel";
import { parseRecipeIngredients, parseRecipeSteps } from "@/lib/recipes/types";
import { getRecipeSocialBundle } from "@/lib/recipes/social";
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
    return { title: "Recipe — RecipeHub" };
  }

  return {
    title: `${recipe.title} — RecipeHub`,
    description: recipe.title,
  };
}

export default async function RecipeDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const user = await getUser();

  const { data: recipe } = await supabase.from("recipes").select("*").eq("id", id).maybeSingle();

  if (!recipe) {
    notFound();
  }

  const isOwner = Boolean(user && user.id === recipe.user_id);
  const social = await getRecipeSocialBundle(recipe.id, { isOwner });

  const ingredients = parseRecipeIngredients(recipe.ingredients);
  const steps = parseRecipeSteps(recipe.steps);

  return (
    <main className="flex-1 bg-white px-4 py-12 dark:bg-[var(--background)] sm:px-6 sm:py-16 lg:px-8">
      <article className="mx-auto w-full max-w-2xl">
        <nav className="mb-8 text-sm font-medium text-slate-500 dark:text-slate-400" aria-label="Breadcrumb">
          <Link href="/dashboard" className="text-[var(--recipehub-primary)] hover:underline">
            Dashboard
          </Link>
          <span className="mx-2" aria-hidden>
            /
          </span>
          <span className="text-slate-700 dark:text-slate-300">{recipe.title}</span>
        </nav>

        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          {recipe.title}
        </h1>
        {recipe.description ? (
          <p className="mt-4 whitespace-pre-wrap text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {recipe.description}
          </p>
        ) : null}

        {recipe.tags && recipe.tags.length > 0 ? (
          <ul className="mt-6 flex flex-wrap gap-2">
            {recipe.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-200"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <RecipeLikeButton
            recipeId={recipe.id}
            currentUserId={user?.id ?? null}
            initialLiked={social.likedByMe}
            initialCount={social.likesCount}
            variant="detail"
          />
          <a href="#comments-heading" className="text-sm font-medium text-slate-600 hover:text-[var(--recipehub-primary)] dark:text-slate-400">
            {social.commentsCount} {social.commentsCount === 1 ? "comment" : "comments"}
          </a>
        </div>

        {recipe.image_url ? (
          <div className="mt-8 w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--recipehub-border)] bg-slate-100 shadow-sm dark:bg-slate-800/50">
            {/* eslint-disable-next-line @next/next/no-img-element -- user-supplied URLs from any host */}
            <img
              src={recipe.image_url}
              alt=""
              className="aspect-video w-full object-cover"
            />
          </div>
        ) : null}

        {isOwner ? (
          <section
            className="mt-10 rounded-2xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] p-6 shadow-sm"
            aria-labelledby="recipe-owner-actions-heading"
          >
            <p className="recipehub-eyebrow">Owner</p>
            <h2 id="recipe-owner-actions-heading" className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
              Manage recipe
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Only you can edit or delete this recipe.
            </p>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-start">
              <Link
                href={`/recipes/${recipe.id}/edit`}
                className="inline-flex rounded-full bg-[var(--recipehub-primary)] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/15 transition-colors hover:bg-[var(--recipehub-primary-hover)]"
              >
                Edit recipe
              </Link>
              <RecipeDeleteControl recipeId={recipe.id} />
            </div>
          </section>
        ) : null}

        {isOwner ? (
          <RecipeOwnerSocialPanel
            likers={social.likers}
            comments={social.comments}
            likesCount={social.likesCount}
            commentsCount={social.commentsCount}
          />
        ) : null}

        <section className="mt-12" aria-labelledby="ingredients-heading">
          <h2 id="ingredients-heading" className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Ingredients
          </h2>
          {ingredients.items.length === 0 ? (
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">No ingredients listed.</p>
          ) : (
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-800 dark:text-slate-200">
              {ingredients.items.map((item, i) => (
                <li key={i}>
                  <span className="font-medium">{item.name}</span>
                  {item.amount ? (
                    <span className="text-slate-600 dark:text-slate-400"> — {item.amount}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-12" aria-labelledby="steps-heading">
          <h2 id="steps-heading" className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Steps
          </h2>
          {steps.items.length === 0 ? (
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">No steps listed.</p>
          ) : (
            <ol className="mt-4 list-decimal space-y-4 pl-5 text-slate-800 dark:text-slate-200">
              {steps.items.map((step, i) => (
                <li key={i} className="whitespace-pre-wrap pl-1 leading-relaxed">
                  {step.text}
                </li>
              ))}
            </ol>
          )}
        </section>

        <RecipeCommentsBlock
          recipeId={recipe.id}
          currentUserId={user?.id ?? null}
          isRecipeOwner={isOwner}
          comments={social.comments}
          commentsCount={social.commentsCount}
        />

        <p className="mt-12 text-sm text-slate-500 dark:text-slate-400">
          <Link href="/dashboard" className="font-medium text-[var(--recipehub-primary)] hover:underline">
            ← Back to dashboard
          </Link>
        </p>
      </article>
    </main>
  );
}
