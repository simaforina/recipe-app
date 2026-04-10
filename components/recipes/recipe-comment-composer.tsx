"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef } from "react";
import { addRecipeCommentAction, type SocialActionState } from "@/app/recipes/social-actions";

type Props = {
  recipeId: string;
};

export function RecipeCommentComposer({ recipeId }: Props) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState(addRecipeCommentAction, {} as SocialActionState);

  useEffect(() => {
    if (state?.ok) {
      formRef.current?.reset();
      router.refresh();
    }
  }, [state?.ok, router]);

  return (
    <form ref={formRef} action={formAction} className="space-y-3">
      <input type="hidden" name="recipe_id" value={recipeId} />
      <div>
        <label htmlFor={`comment-${recipeId}`} className="text-sm font-medium text-slate-800 dark:text-slate-200">
          Add a comment
        </label>
        <textarea
          id={`comment-${recipeId}`}
          name="body"
          required
          rows={4}
          disabled={pending}
          placeholder="What would you cook first? Tips, substitutions, cheers…"
          className="mt-2 w-full rounded-xl border border-[var(--recipehub-border)] bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:border-[var(--recipehub-primary)] focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-900/40 dark:text-slate-100 dark:placeholder:text-slate-500"
        />
      </div>
      {state?.error ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex rounded-full bg-[var(--recipehub-primary)] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/15 transition-colors hover:bg-[var(--recipehub-primary-hover)] disabled:opacity-60"
      >
        {pending ? "Posting…" : "Post comment"}
      </button>
    </form>
  );
}
