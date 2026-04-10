import Link from "next/link";

type Props = {
  initialQuery: string;
};

export function RecipeHomeSearch({ initialQuery }: Props) {
  return (
    <div className="bg-white px-4 pb-2 pt-8 dark:bg-[var(--background)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <form
          action="/"
          method="get"
          className="flex flex-col gap-3 sm:flex-row sm:items-center"
          role="search"
          aria-label="Search recipes"
        >
          <div className="relative min-w-0 flex-1">
            <label htmlFor="home-recipe-search" className="sr-only">
              Search recipes by title or description
            </label>
            <input
              id="home-recipe-search"
              name="q"
              type="search"
              defaultValue={initialQuery}
              placeholder="Search by title or description…"
              autoComplete="off"
              enterKeyHint="search"
              className="w-full rounded-full border border-slate-200 bg-white py-3 pl-5 pr-4 text-sm text-slate-900 shadow-sm outline-none ring-2 ring-transparent transition-[border-color,box-shadow] placeholder:text-slate-400 focus:border-[var(--recipehub-primary)] focus:ring-blue-500/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="submit"
              className="rounded-full bg-[var(--recipehub-primary)] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/15 transition-colors hover:bg-[var(--recipehub-primary-hover)]"
            >
              Search
            </button>
            {initialQuery ? (
              <Link
                href="/"
                className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Clear
              </Link>
            ) : null}
          </div>
        </form>
      </div>
    </div>
  );
}
