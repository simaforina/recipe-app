import Link from "next/link";
import { RecipeCommentComposer } from "@/components/recipes/recipe-comment-composer";
import { RecipeCommentRow } from "@/components/recipes/recipe-comment-row";
import type { RecipeCommentWithAuthor } from "@/lib/recipes/social";

type Props = {
  recipeId: string;
  currentUserId: string | null;
  isRecipeOwner: boolean;
  comments: RecipeCommentWithAuthor[];
  commentsCount: number;
};

export function RecipeCommentsBlock({
  recipeId,
  currentUserId,
  isRecipeOwner,
  comments,
  commentsCount,
}: Props) {
  const loginHref = `/login?next=${encodeURIComponent(`/recipes/${recipeId}`)}`;

  return (
    <section className="mt-14" aria-labelledby="comments-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="comments-heading" className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          Comments
          <span className="ml-2 text-sm font-normal text-slate-500 dark:text-slate-400">({commentsCount})</span>
        </h2>
      </div>

      <div className="mt-6 rounded-2xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] p-6 shadow-sm">
        {currentUserId ? (
          <RecipeCommentComposer recipeId={recipeId} />
        ) : (
          <p className="text-sm text-slate-600 dark:text-slate-400">
            <Link href={loginHref} className="font-medium text-[var(--recipehub-primary)] hover:underline">
              Sign in
            </Link>{" "}
            to join the conversation.
          </p>
        )}
      </div>

      {comments.length === 0 ? (
        <p className="mt-6 text-sm text-slate-600 dark:text-slate-400">No comments yet — be the first.</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {comments.map((comment) => (
            <RecipeCommentRow
              key={comment.id}
              recipeId={recipeId}
              comment={comment}
              canDelete={currentUserId === comment.userId || isRecipeOwner}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
