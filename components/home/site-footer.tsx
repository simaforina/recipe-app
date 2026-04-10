import Link from "next/link";

type SiteFooterProps = {
  signedIn?: boolean;
};

export function SiteFooter({ signedIn = false }: SiteFooterProps) {
  return (
    <footer className="mt-auto border-t border-[var(--recipehub-border)] bg-slate-50/90 px-4 py-16 dark:bg-slate-950/50 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
            RecipeHub
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Share recipes, discover new dishes, and connect with cooks everywhere.
          </p>
        </div>
        {!signedIn ? (
          <nav className="flex flex-wrap gap-x-10 gap-y-3 text-sm font-medium" aria-label="Footer">
            <Link
              href="/signup"
              className="text-slate-500 transition-colors hover:text-[var(--recipehub-primary)] dark:text-slate-400"
            >
              Sign up
            </Link>
            <Link
              href="/login"
              className="text-slate-500 transition-colors hover:text-[var(--recipehub-primary)] dark:text-slate-400"
            >
              Log in
            </Link>
          </nav>
        ) : null}
      </div>
      <p className="mx-auto mt-12 max-w-6xl border-t border-[var(--recipehub-border)] pt-8 text-center text-xs text-slate-500 sm:text-left dark:text-slate-500">
        © {new Date().getFullYear()} RecipeHub. Working title.
      </p>
    </footer>
  );
}
