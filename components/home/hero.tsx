export function Hero() {
  return (
    <section
      className="relative overflow-hidden border-b border-[var(--recipehub-border)] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(194,65,12,0.15),transparent)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(251,146,60,0.12),transparent)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl">
        <p className="mb-4 text-center text-sm font-semibold uppercase tracking-wider text-[var(--recipehub-primary)]">
          SaaS + social for cooks
        </p>
        <h1
          id="hero-heading"
          className="mx-auto max-w-3xl text-center text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl"
        >
          Your recipes, your community, one hub
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-[var(--recipehub-muted)]">
          Create structured recipes with ingredients and steps, discover dishes
          from home cooks and bloggers, and engage with likes, comments, and
          saves—tailored for everyday meals and niche diets alike.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <button
            type="button"
            className="w-full rounded-xl bg-[var(--recipehub-primary)] px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-900/20 transition-colors hover:bg-[var(--recipehub-primary-hover)] sm:w-auto dark:shadow-orange-950/30"
          >
            Start cooking
          </button>
          <button
            type="button"
            className="w-full rounded-xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] px-8 py-3.5 text-base font-semibold text-[var(--foreground)] transition-colors hover:bg-stone-50 dark:hover:bg-stone-900 sm:w-auto"
          >
            Browse the feed
          </button>
        </div>
        <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-[var(--recipehub-muted)]">
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--recipehub-accent)]" />
            Email & OAuth sign-in (coming soon)
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--recipehub-accent)]" />
            Save recipes &amp; build your profile
          </li>
        </ul>
      </div>
    </section>
  );
}
