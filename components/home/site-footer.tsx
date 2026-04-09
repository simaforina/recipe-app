import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--recipehub-border)] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-semibold text-[var(--foreground)]">RecipeHub</p>
          <p className="mt-2 max-w-xs text-sm text-[var(--recipehub-muted)]">
            Share recipes, discover new dishes, and connect with cooks everywhere.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm" aria-label="Footer">
          <Link href="#features" className="text-[var(--recipehub-muted)] hover:text-[var(--foreground)]">
            Features
          </Link>
          <span className="text-[var(--recipehub-muted)]">Auth (Supabase) — coming</span>
          <span className="text-[var(--recipehub-muted)]">Search &amp; filters — coming</span>
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-center text-xs text-[var(--recipehub-muted)] sm:text-left">
        © {new Date().getFullYear()} RecipeHub. Working title.
      </p>
    </footer>
  );
}
