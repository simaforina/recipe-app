"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { RecipeLikeButton } from "@/components/recipes/recipe-like-button";
import { loadMoreRecentRecipesAction, loadMoreSearchRecipesAction } from "@/app/recent-feed-actions";
import type { RecentRecipeCard } from "@/lib/recipes/recent-feed";

const cardClass =
  "group flex flex-col rounded-2xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-200 hover:shadow-md dark:hover:border-slate-600";

type FeedVariant = "recent" | "search";

function RecipeFeedCard({ recipe, currentUserId }: { recipe: RecentRecipeCard; currentUserId: string }) {
  const [likesCount, setLikesCount] = useState(recipe.likesCount);

  useEffect(() => {
    setLikesCount(recipe.likesCount);
  }, [recipe.id, recipe.likesCount]);

  return (
    <li>
      <div className={`${cardClass} h-full min-h-[12rem]`}>
        <Link
          href={`/recipes/${recipe.id}`}
          className="flex min-h-0 flex-1 flex-col no-underline outline-none focus-visible:ring-2 focus-visible:ring-[var(--recipehub-primary)] focus-visible:ring-offset-2"
        >
          <h3 className="text-lg font-semibold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-[var(--recipehub-primary)] dark:text-slate-100">
            {recipe.title}
          </h3>
          {recipe.description ? (
            <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {recipe.description}
            </p>
          ) : (
            <p className="mt-3 flex-1 text-sm italic text-slate-500 dark:text-slate-500">No description</p>
          )}
          <p className="mt-5 text-xs text-slate-500 dark:text-slate-400">
            Added by{" "}
            <span className="font-medium text-slate-800 dark:text-slate-200">{recipe.authorUsername}</span>
          </p>
        </Link>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--recipehub-border)] pt-4">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-800 dark:text-slate-200">{likesCount}</span> likes
            <span className="mx-2 text-slate-300 dark:text-slate-600" aria-hidden>
              ·
            </span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">{recipe.commentsCount}</span>{" "}
            comments
          </p>
          <RecipeLikeButton
            recipeId={recipe.id}
            currentUserId={currentUserId}
            initialLiked={recipe.likedByMe}
            initialCount={recipe.likesCount}
            variant="card"
            onLikesStateChange={({ count }) => setLikesCount(count)}
          />
        </div>
      </div>
    </li>
  );
}

type Props = {
  currentUserId: string;
  initialItems: RecentRecipeCard[];
  initialHasMore: boolean;
  variant: FeedVariant;
  /** Required when variant is search — used for pagination and empty copy. */
  searchQuery?: string;
};

export function RecentRecipesFeed({
  currentUserId,
  initialItems,
  initialHasMore,
  variant,
  searchQuery = "",
}: Props) {
  const [items, setItems] = useState(initialItems);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [pending, startTransition] = useTransition();
  const itemCountRef = useRef(initialItems.length);
  itemCountRef.current = items.length;

  const trimmedQuery = searchQuery.trim();
  const isSearch = variant === "search" && trimmedQuery.length > 0;

  function handleLoadMore() {
    startTransition(async () => {
      const next = isSearch
        ? await loadMoreSearchRecipesAction(trimmedQuery, itemCountRef.current)
        : await loadMoreRecentRecipesAction(itemCountRef.current);
      setItems((prev) => [...prev, ...next.items]);
      setHasMore(next.hasMore);
    });
  }

  const headingBlock = (
    <div className="max-w-2xl">
      <p className="recipehub-eyebrow">{isSearch ? "Search" : "Community"}</p>
      <h2
        id="recent-recipes-heading"
        className="mt-3 text-3xl font-semibold tracking-tight text-[var(--recipehub-primary)] sm:text-4xl"
      >
        {isSearch ? "Search results" : "Last added"}
      </h2>
      {isSearch ? (
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Matches for{" "}
          <span className="font-medium text-slate-800 dark:text-slate-200">&ldquo;{trimmedQuery}&rdquo;</span> in
          title or description.
        </p>
      ) : null}
    </div>
  );

  if (items.length === 0) {
    if (isSearch) {
      return (
        <section
          className="border-t border-[var(--recipehub-border)] bg-white px-4 py-16 dark:bg-[var(--background)] sm:px-6 sm:py-20 lg:px-8"
          aria-labelledby="recent-recipes-heading"
        >
          <div className="mx-auto max-w-6xl">
            {headingBlock}
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              No recipes match that search. Try another word or{" "}
              <Link href="/" className="font-medium text-[var(--recipehub-primary)] hover:underline">
                browse latest recipes
              </Link>
              .
            </p>
          </div>
        </section>
      );
    }

    return (
      <section
        className="border-t border-[var(--recipehub-border)] bg-white px-4 py-16 dark:bg-[var(--background)] sm:px-6 sm:py-20 lg:px-8"
        aria-labelledby="recent-recipes-heading"
      >
        <div className="mx-auto max-w-6xl">
          {headingBlock}
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            No recipes yet. Be the first to add one from your dashboard.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="border-t border-[var(--recipehub-border)] bg-white px-4 py-16 dark:bg-[var(--background)] sm:px-6 sm:py-20 lg:px-8"
      aria-labelledby="recent-recipes-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          {headingBlock}
          {!isSearch ? (
            <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-right dark:text-slate-400">
              Recently added from cooks across RecipeHub — newest first.
            </p>
          ) : (
            <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-right dark:text-slate-400">
              Newest matches shown first.
            </p>
          )}
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((recipe) => (
            <RecipeFeedCard key={recipe.id} recipe={recipe} currentUserId={currentUserId} />
          ))}
        </ul>

        {hasMore ? (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={handleLoadMore}
              disabled={pending}
              className="rounded-full border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] px-8 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:bg-slate-50 disabled:opacity-60 dark:text-slate-200 dark:hover:bg-slate-800/80"
            >
              {pending ? "Loading…" : "See more"}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
