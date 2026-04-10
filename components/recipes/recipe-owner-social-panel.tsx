import type { RecipeCommentWithAuthor, RecipeLiker } from "@/lib/recipes/social";

type Props = {
  likers: RecipeLiker[];
  comments: RecipeCommentWithAuthor[];
  likesCount: number;
  commentsCount: number;
};

export function RecipeOwnerSocialPanel({ likers, comments, likesCount, commentsCount }: Props) {
  const commentAuthors = [...new Map(comments.map((c) => [c.userId, c.authorUsername] as const)).entries()].map(
    ([userId, username]) => ({ userId, username }),
  );

  return (
    <section
      className="mt-10 rounded-2xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] p-6 shadow-sm"
      aria-labelledby="owner-activity-heading"
    >
      <p className="recipehub-eyebrow">Activity</p>
      <h2 id="owner-activity-heading" className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
        Who engaged with this recipe
      </h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        {likesCount} {likesCount === 1 ? "like" : "likes"} · {commentsCount}{" "}
        {commentsCount === 1 ? "comment" : "comments"}
      </p>

      <div className="mt-6 grid gap-8 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Likes</h3>
          {likers.length === 0 ? (
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">No likes yet.</p>
          ) : (
            <ul className="mt-3 max-h-48 space-y-2 overflow-y-auto text-sm text-slate-800 dark:text-slate-200">
              {likers.map((liker) => (
                <li key={liker.userId} className="flex justify-between gap-2">
                  <span className="font-medium">{liker.username}</span>
                  <time className="shrink-0 text-xs text-slate-500 dark:text-slate-400" dateTime={liker.likedAt}>
                    {new Date(liker.likedAt).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                </li>
              ))}
            </ul>
          )}
          {likesCount > likers.length ? (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Showing first {likers.length} likers.
            </p>
          ) : null}
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Commenters</h3>
          {commentAuthors.length === 0 ? (
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">No comments yet.</p>
          ) : (
            <ul className="mt-3 space-y-1 text-sm text-slate-800 dark:text-slate-200">
              {commentAuthors.map(({ userId, username }) => (
                <li key={userId}>
                  <span className="font-medium">{username}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
