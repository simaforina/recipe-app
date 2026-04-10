import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { DEFAULT_LOGIN_REDIRECT } from "@/lib/auth/paths";
import { fetchRecipeEngagementMap } from "@/lib/recipes/engagement";
import { getSavedRecipesForUser } from "@/lib/recipes/liked-recipes";
import { createClient } from "@/lib/supabase/server";
import { getUser } from "@/lib/supabase/get-user";

export const metadata: Metadata = {
  title: "Dashboard — RecipeHub",
  description: "Your RecipeHub dashboard",
};

export default async function DashboardPage() {
  const user = await getUser();
  if (!user) {
    redirect(`/login?next=${encodeURIComponent(DEFAULT_LOGIN_REDIRECT)}`);
  }

  const supabase = await createClient();
  const [{ data: recipes }, savedList] = await Promise.all([
    supabase
      .from("recipes")
      .select("id, title, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(30),
    getSavedRecipesForUser(supabase, user.id),
  ]);

  const list = recipes ?? [];
  const engagement = await fetchRecipeEngagementMap(
    supabase,
    list.map((r) => r.id),
  );

  return (
    <main className="flex-1 bg-white px-4 py-12 dark:bg-[var(--background)] sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <p className="recipehub-eyebrow">Your account</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--recipehub-primary)] sm:text-4xl">
          Dashboard
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Signed in as{" "}
          <span className="font-medium text-slate-900 dark:text-slate-100">{user.email ?? user.id}</span>
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link
            href="/recipes/new"
            className="inline-flex rounded-full bg-[var(--recipehub-primary)] px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/15 transition-colors hover:bg-[var(--recipehub-primary-hover)]"
          >
            New recipe
          </Link>
          <Link
            href="/profile"
            className="inline-flex rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Edit profile
          </Link>
        </div>

        <section className="mt-14" aria-labelledby="my-recipes-heading">
          <h2 id="my-recipes-heading" className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            My recipes
          </h2>
          {list.length === 0 ? (
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              You have not created any recipes yet.{" "}
              <Link href="/recipes/new" className="font-medium text-[var(--recipehub-primary)] hover:underline">
                Create your first recipe
              </Link>
              .
            </p>
          ) : (
            <ul className="mt-6 divide-y divide-[var(--recipehub-border)] overflow-hidden rounded-2xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] shadow-sm">
              {list.map((r) => (
                <li key={r.id} className="flex items-stretch gap-0 sm:gap-1">
                  <Link
                    href={`/recipes/${r.id}`}
                    className="flex min-w-0 flex-1 items-center justify-between gap-4 px-4 py-4 text-sm transition-colors hover:bg-slate-50 sm:px-5 dark:hover:bg-slate-800/40"
                  >
                    <span className="min-w-0 font-medium text-slate-900 dark:text-slate-100">{r.title}</span>
                    <span className="flex shrink-0 flex-col items-end gap-1 text-right sm:flex-row sm:items-center sm:gap-3">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {engagement.get(r.id)?.likes ?? 0} likes · {engagement.get(r.id)?.comments ?? 0} comments
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {new Date(r.created_at).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </span>
                  </Link>
                  <div className="flex shrink-0 items-center border-l border-[var(--recipehub-border)] px-3 py-2 sm:px-4">
                    <Link
                      href={`/recipes/${r.id}/edit`}
                      className="rounded-full px-3 py-1.5 text-xs font-semibold text-[var(--recipehub-primary)] transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/40"
                    >
                      Edit
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-12" aria-labelledby="saved-recipes-heading">
          <h2 id="saved-recipes-heading" className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Saved recipes
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Recipes you have liked. Unlike a recipe from its page to remove it from this list.
          </p>
          {savedList.length === 0 ? (
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Nothing saved yet.{" "}
              <Link href="/" className="font-medium text-[var(--recipehub-primary)] hover:underline">
                Browse recipes on the home page
              </Link>{" "}
              and tap like to save one here.
            </p>
          ) : (
            <ul className="mt-6 divide-y divide-[var(--recipehub-border)] overflow-hidden rounded-2xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] shadow-sm">
              {savedList.map((r) => (
                <li key={r.id}>
                  <Link
                    href={`/recipes/${r.id}`}
                    className="flex min-w-0 flex-col gap-1 px-4 py-4 text-sm transition-colors hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between sm:px-5 dark:hover:bg-slate-800/40"
                  >
                    <span className="min-w-0 font-medium text-slate-900 dark:text-slate-100">{r.title}</span>
                    <span className="flex shrink-0 flex-col gap-0.5 text-xs text-slate-500 sm:items-end dark:text-slate-400">
                      <span>
                        By <span className="font-medium text-slate-700 dark:text-slate-300">{r.authorUsername}</span>
                      </span>
                      <span>
                        Saved{" "}
                        {new Date(r.likedAt).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <p className="mt-12 text-sm text-slate-500 dark:text-slate-400">
          <Link href="/" className="font-medium text-[var(--recipehub-primary)] hover:underline">
            ← Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
