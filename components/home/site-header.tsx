import Link from "next/link";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { getUser } from "@/lib/supabase/get-user";

export async function SiteHeader() {
  const user = await getUser();

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--recipehub-border)] bg-white/90 backdrop-blur-xl backdrop-saturate-150 dark:bg-[var(--background)]/90">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-semibold tracking-tight text-[var(--foreground)]"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--recipehub-primary)] text-xs font-bold text-white shadow-sm shadow-blue-600/20 transition-transform group-hover:scale-[1.02]"
            aria-hidden
          >
            RH
          </span>
          <span className="text-base text-[var(--recipehub-primary)] sm:text-lg">RecipeHub</span>
        </Link>
        <nav
          className="hidden items-center gap-8 text-sm font-medium text-slate-500 dark:text-slate-400 md:flex"
          aria-label="Main"
        >
          {user ? (
            <>
              <Link href="/dashboard" className="transition-colors hover:text-slate-900 dark:hover:text-white">
                Dashboard
              </Link>
              <Link href="/profile" className="transition-colors hover:text-slate-900 dark:hover:text-white">
                Profile
              </Link>
            </>
          ) : (
            <>
              <Link href="/signup" className="transition-colors hover:text-slate-900 dark:hover:text-white">
                Sign up
              </Link>
              <Link href="/login" className="transition-colors hover:text-slate-900 dark:hover:text-white">
                Log in
              </Link>
            </>
          )}
        </nav>
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          {user ? (
            <>
              <span
                className="hidden max-w-[12rem] truncate text-sm text-slate-500 dark:text-slate-400 sm:inline"
                title={user.email ?? undefined}
              >
                {user.email}
              </span>
              <SignOutButton className="rounded-full border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/80" />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden rounded-full px-4 py-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white sm:inline"
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-[var(--recipehub-primary)] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/15 transition-colors hover:bg-[var(--recipehub-primary-hover)]"
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
