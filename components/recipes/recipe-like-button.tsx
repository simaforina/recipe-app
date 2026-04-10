"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { toggleRecipeLikeAction } from "@/app/recipes/social-actions";

type Props = {
  recipeId: string;
  currentUserId: string | null;
  initialLiked: boolean;
  initialCount: number;
  variant: "card" | "detail";
  /** Fired when the UI toggles optimistically and if the request fails (revert). Keeps sibling labels in sync on the home cards. */
  onLikesStateChange?: (next: { liked: boolean; count: number }) => void;
};

export function RecipeLikeButton({
  recipeId,
  currentUserId,
  initialLiked,
  initialCount,
  variant,
  onLikesStateChange,
}: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);

  useEffect(() => {
    setLiked(initialLiked);
    setCount(initialCount);
  }, [initialLiked, initialCount]);

  const isCard = variant === "card";
  const baseBtn =
    "inline-flex items-center gap-1.5 rounded-full border text-xs font-semibold transition-colors disabled:opacity-60";
  const sizing = isCard ? "px-3 py-1.5" : "px-4 py-2 text-sm";
  const likedStyles = liked
    ? "border-blue-200 bg-blue-50 text-[var(--recipehub-primary)] dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200"
    : "border-[var(--recipehub-border)] bg-[var(--recipehub-card)] text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/80";

  if (!currentUserId) {
    const loginNext = `/login?next=${encodeURIComponent(`/recipes/${recipeId}`)}`;
    return (
      <span className={`inline-flex items-center gap-2 ${isCard ? "text-xs" : "text-sm"}`}>
        <span className="font-medium text-slate-600 dark:text-slate-400" aria-hidden>
          ♥ {initialCount}
        </span>
        <Link
          href={loginNext}
          className={`${baseBtn} ${sizing} ${likedStyles} no-underline`}
        >
          Sign in to like
        </Link>
      </span>
    );
  }

  function handleClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (pending) return;

    const prevLiked = liked;
    const prevCount = count;
    const nextLiked = !liked;
    const nextCount = Math.max(0, nextLiked ? count + 1 : count - 1);
    setLiked(nextLiked);
    setCount(nextCount);
    onLikesStateChange?.({ liked: nextLiked, count: nextCount });

    startTransition(async () => {
      const res = await toggleRecipeLikeAction(recipeId);
      if (!res.ok) {
        setLiked(prevLiked);
        setCount(prevCount);
        onLikesStateChange?.({ liked: prevLiked, count: prevCount });
        return;
      }
      router.refresh();
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      aria-pressed={liked}
      aria-busy={pending}
      className={`${baseBtn} ${sizing} ${likedStyles}`}
    >
      <span aria-hidden>{liked ? "♥" : "♡"}</span>
      <span>{count}</span>
      <span className="sr-only">{liked ? "Unlike recipe" : "Like recipe"}</span>
    </button>
  );
}
