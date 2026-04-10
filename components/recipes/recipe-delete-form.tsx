"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { deleteRecipeAction, type DeleteRecipeState } from "@/app/recipes/actions";

const initialState: DeleteRecipeState = {};

export function RecipeDeleteControl({ recipeId }: { recipeId: string }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [state, formAction, pending] = useActionState(deleteRecipeAction, initialState);

  useEffect(() => {
    if (state.ok) {
      router.push("/dashboard");
      router.refresh();
    }
  }, [state.ok, router]);

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="rounded-full border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-800 transition-colors hover:bg-red-100 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200 dark:hover:bg-red-950"
      >
        Delete recipe
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[var(--recipehub-border)] bg-slate-50/80 p-5 dark:bg-slate-800/30">
      <p className="text-sm text-slate-800 dark:text-slate-200">
        Delete this recipe permanently? This cannot be undone.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <form action={formAction} className="inline">
          <input type="hidden" name="recipe_id" value={recipeId} />
          <button
            type="submit"
            disabled={pending}
            className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700 disabled:opacity-60"
          >
            {pending ? "Deleting…" : "Yes, delete"}
          </button>
        </form>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          disabled={pending}
          className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          Cancel
        </button>
      </div>
      {state.error ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {state.error}
        </p>
      ) : null}
      <p className="text-xs text-[var(--recipehub-muted)]">
        Tip: you can also{" "}
        <Link href="/dashboard" className="font-medium text-[var(--recipehub-primary)] hover:underline">
          return to the dashboard
        </Link>{" "}
        without deleting.
      </p>
    </div>
  );
}
