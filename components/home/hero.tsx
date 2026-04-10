import Link from "next/link";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden border-b border-[var(--recipehub-border)] bg-white px-4 pb-24 pt-16 dark:bg-[var(--background)] sm:px-6 sm:pb-28 sm:pt-20 lg:px-8 lg:pb-32 lg:pt-24"
      aria-labelledby="hero-heading"
    >
      {/* Soft mesh blobs (Keynote-style) */}
      <div
        className="pointer-events-none absolute left-[10%] top-0 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,var(--recipehub-mesh-blue),transparent_68%)] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[380px] w-[380px] translate-x-1/4 rounded-full bg-[radial-gradient(circle_at_center,var(--recipehub-mesh-cyan),transparent_70%)] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 h-[280px] w-[440px] rounded-full bg-[radial-gradient(circle_at_center,var(--recipehub-mesh-violet),transparent_72%)] blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <p className="recipehub-eyebrow">Recipe platform</p>
        <h1
          id="hero-heading"
          className="mt-6 text-balance text-4xl font-semibold tracking-tight text-[var(--recipehub-primary)] sm:text-6xl sm:leading-[1.05] lg:text-7xl"
        >
          The place for your next great recipe.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base font-normal leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-relaxed">
          Sign in to save recipes and share your kitchen. New here? Create an account in one step.
        </p>
        <div className="mt-12 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center sm:justify-center">
          <Link
            href="/signup"
            className="inline-flex w-full items-center justify-center rounded-full bg-[var(--recipehub-primary)] px-8 py-3.5 text-base font-semibold text-white shadow-md shadow-blue-600/15 transition-colors hover:bg-[var(--recipehub-primary-hover)] sm:w-auto"
          >
            Start cooking
          </Link>
          <Link
            href="/login"
            className="inline-flex w-full items-center justify-center rounded-full border border-slate-200 bg-white/80 px-8 py-3.5 text-base font-semibold text-slate-700 shadow-sm backdrop-blur-sm transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-800 sm:w-auto"
          >
            Sign in
          </Link>
        </div>
        <p className="mx-auto mt-10 max-w-xl text-center text-sm text-slate-500 dark:text-slate-400">
          RecipeHub — share recipes, discover dishes, cook together.
        </p>
      </div>
    </section>
  );
}
