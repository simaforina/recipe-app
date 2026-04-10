"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { deleteRecipeCommentAction, type SocialActionState } from "@/app/recipes/social-actions";
import type { RecipeCommentWithAuthor } from "@/lib/recipes/social";

type Props = {
  recipeId: string;
  comment: RecipeCommentWithAuthor;
  canDelete: boolean;
};

export function RecipeCommentRow({ recipeId, comment, canDelete }: Props) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(deleteRecipeCommentAction, {} as SocialActionState);

  useEffect(() => {
    if (state?.ok) {
      router.refresh();
    }
  }, [state?.ok, router]);

  const formatted = new Date(comment.createdAt).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <li className="rounded-xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] px-4 py-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{comment.authorUsername}</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            <time dateTime={comment.createdAt}>{formatted}</time>
          </p>
        </div>
        {canDelete ? (
          <form action={formAction} className="shrink-0">
            <input type="hidden" name="comment_id" value={comment.id} />
            <input type="hidden" name="recipe_id" value={recipeId} />
            <button
              type="submit"
              disabled={pending}
              className="rounded-full px-3 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40 disabled:opacity-60"
            >
              {pending ? "…" : "Remove"}
            </button>
          </form>
        ) : null}
      </div>
      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-800 dark:text-slate-200">
        {comment.body}
      </p>
      {state?.error ? (
        <p className="mt-2 text-xs text-red-600 dark:text-red-400" role="alert">
          {state.error}
        </p>
      ) : null}
    </li>
  );
}
