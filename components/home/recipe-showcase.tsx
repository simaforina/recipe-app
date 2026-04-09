const sampleRecipes = [
  {
    title: "Citrus herb salmon",
    author: "Maya K.",
    tags: ["Gluten-free", "High protein"],
    time: "35 min",
    likes: 128,
    gradient: "from-teal-600/90 to-emerald-800/90",
  },
  {
    title: "Weeknight lentil soup",
    author: "Jordan P.",
    tags: ["Vegan", "Meal prep"],
    time: "50 min",
    likes: 94,
    gradient: "from-amber-700/90 to-orange-900/90",
  },
  {
    title: "Berry oat breakfast bowl",
    author: "Sam R.",
    tags: ["Lactose-free", "Quick"],
    time: "15 min",
    likes: 210,
    gradient: "from-rose-600/90 to-purple-900/90",
  },
];

export function RecipeShowcase() {
  return (
    <section
      id="feed"
      className="scroll-mt-16 border-b border-[var(--recipehub-border)] px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      aria-labelledby="showcase-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="showcase-heading"
              className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl"
            >
              From the feed
            </h2>
            <p className="mt-2 text-lg text-[var(--recipehub-muted)]">
              Preview of how recipes will appear—search and filters plug in next.
            </p>
          </div>
          <button
            type="button"
            className="shrink-0 rounded-lg border border-[var(--recipehub-border)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-stone-100 dark:hover:bg-stone-900"
          >
            View all (soon)
          </button>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sampleRecipes.map((r) => (
            <li key={r.title}>
              <article className="group overflow-hidden rounded-2xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] shadow-sm transition-shadow hover:shadow-lg">
                <div
                  className={`relative aspect-[4/3] bg-gradient-to-br ${r.gradient} flex items-end p-4`}
                >
                  <span className="rounded-md bg-black/30 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    {r.time}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-[var(--foreground)] group-hover:text-[var(--recipehub-primary)] transition-colors">
                    {r.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--recipehub-muted)]">by {r.author}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {r.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-4 border-t border-[var(--recipehub-border)] pt-4 text-sm text-[var(--recipehub-muted)]">
                    <span className="inline-flex items-center gap-1.5" aria-label={`${r.likes} likes`}>
                      <span aria-hidden>❤️</span> {r.likes}
                    </span>
                    <span className="inline-flex items-center gap-1.5" aria-hidden>
                      💬 Comment
                    </span>
                    <span className="inline-flex items-center gap-1.5" aria-hidden>
                      🔖 Save
                    </span>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
