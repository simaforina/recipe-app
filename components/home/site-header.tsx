import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--recipehub-border)] bg-[var(--background)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold tracking-tight text-[var(--foreground)]"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--recipehub-primary)] text-sm text-white"
            aria-hidden
          >
            RH
          </span>
          <span className="text-lg">RecipeHub</span>
        </Link>
        <nav
          className="hidden items-center gap-6 text-sm font-medium text-[var(--recipehub-muted)] md:flex"
          aria-label="Main"
        >
          <Link
            href="#feed"
            className="transition-colors hover:text-[var(--foreground)]"
          >
            Feed
          </Link>
          <Link
            href="#features"
            className="transition-colors hover:text-[var(--foreground)]"
          >
            Discover
          </Link>
          <Link
            href="#features"
            className="transition-colors hover:text-[var(--foreground)]"
          >
            Features
          </Link>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-[var(--recipehub-muted)] transition-colors hover:text-[var(--foreground)] sm:inline"
          >
            Sign in
          </button>
          <button
            type="button"
            className="rounded-lg bg-[var(--recipehub-primary)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--recipehub-primary-hover)]"
          >
            Get started
          </button>
        </div>
      </div>
    </header>
  );
}
