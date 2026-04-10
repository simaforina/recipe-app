import { Skeleton } from "@/components/ui/skeleton";

/** Visually hidden label for route loading states. */
export function LoadingStatus() {
  return <span className="sr-only">Loading…</span>;
}

/** Matches `SiteHeader` height and layout. */
export function HeaderSkeleton() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--recipehub-border)] bg-white/90 backdrop-blur-xl dark:bg-[var(--background)]/90">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <Skeleton className="h-9 w-9 rounded-xl" />
          <Skeleton className="h-6 w-28 rounded-md sm:w-32" />
        </div>
        <div className="hidden gap-6 md:flex">
          <Skeleton className="h-4 w-16 rounded" />
          <Skeleton className="h-4 w-14 rounded" />
        </div>
        <Skeleton className="h-9 w-24 rounded-full sm:w-28" />
      </div>
    </header>
  );
}

/** Matches `SiteFooter` footprint. */
export function FooterSkeleton() {
  return (
    <footer className="mt-auto border-t border-[var(--recipehub-border)] bg-slate-50/90 px-4 py-12 dark:bg-slate-950/50 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:justify-between">
        <div className="space-y-3">
          <Skeleton className="h-4 w-24 rounded" />
          <Skeleton className="h-16 max-w-xs rounded-lg" />
        </div>
        <Skeleton className="h-8 w-40 rounded-full" />
      </div>
      <Skeleton className="mx-auto mt-10 h-3 max-w-6xl rounded" />
    </footer>
  );
}

/** Guest marketing hero (optional; use when you want a lighter root loading than the feed skeleton). */
export function HomeGuestSkeleton() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="relative overflow-hidden border-b border-[var(--recipehub-border)] bg-white px-4 pb-20 pt-16 dark:bg-[var(--background)] sm:px-6 sm:pb-28 sm:pt-20 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Skeleton className="mx-auto h-4 w-32 rounded-full" />
          <Skeleton className="mx-auto mt-6 h-12 w-full max-w-2xl rounded-xl sm:h-16" />
          <Skeleton className="mx-auto mt-6 h-20 max-w-2xl rounded-xl" />
          <div className="mx-auto mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Skeleton className="h-12 w-full rounded-full sm:w-40" />
            <Skeleton className="h-12 w-full rounded-full sm:w-32" />
          </div>
        </div>
      </section>
    </div>
  );
}

/** Full home shell while `page.tsx` resolves (header + feed-style main + footer). */
export function HomePageSkeleton() {
  return (
    <div className="flex min-h-full flex-col bg-[var(--background)]">
      <LoadingStatus />
      <HeaderSkeleton />
      <main className="flex-1">
        <HomeFeedSkeleton />
      </main>
      <FooterSkeleton />
    </div>
  );
}

/** Signed-in home: search bar + recipe grid. */
export function HomeFeedSkeleton() {
  return (
    <div className="flex flex-1 flex-col bg-white dark:bg-[var(--background)]">
      <div className="px-4 pb-2 pt-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Skeleton className="h-12 w-full flex-1 rounded-full" />
            <Skeleton className="h-12 w-full rounded-full sm:w-28" />
          </div>
        </div>
      </div>
      <section className="border-t border-[var(--recipehub-border)] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Skeleton className="h-4 w-28 rounded-full" />
          <Skeleton className="mt-4 h-10 w-64 max-w-full rounded-xl" />
          <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <li key={i} className="rounded-2xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] p-6 shadow-sm">
                <Skeleton className="h-6 w-[min(100%,280px)] rounded-lg" />
                <Skeleton className="mt-3 h-4 w-full rounded" />
                <Skeleton className="mt-2 h-4 w-full rounded" />
                <Skeleton className="mt-2 h-4 w-2/3 rounded" />
                <div className="mt-6 border-t border-[var(--recipehub-border)] pt-4">
                  <Skeleton className="h-3 w-32 rounded" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

/** Dashboard main column. */
export function DashboardSkeleton() {
  return (
    <main className="flex-1 bg-white px-4 py-12 dark:bg-[var(--background)] sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <Skeleton className="h-4 w-32 rounded-full" />
        <Skeleton className="h-10 w-64 max-w-full rounded-xl" />
        <Skeleton className="h-5 w-96 max-w-full rounded-lg" />
        <div className="flex flex-wrap gap-3 pt-2">
          <Skeleton className="h-11 w-36 rounded-full" />
          <Skeleton className="h-11 w-32 rounded-full" />
        </div>
        <Skeleton className="h-6 w-40 rounded-lg pt-6" />
        <div className="overflow-hidden rounded-2xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] shadow-sm">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center justify-between gap-4 border-b border-[var(--recipehub-border)] px-4 py-4 last:border-b-0 sm:px-5"
            >
              <Skeleton className="h-5 flex-1 rounded-lg" />
              <Skeleton className="h-4 w-24 shrink-0 rounded" />
            </div>
          ))}
        </div>
        <Skeleton className="h-40 w-full max-w-6xl rounded-2xl border border-[var(--recipehub-border)]" />
      </div>
    </main>
  );
}

/** Profile / generic form page. */
export function ProfileFormSkeleton() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Skeleton className="h-4 w-48 rounded-lg" />
      <Skeleton className="mt-6 h-9 w-56 rounded-xl" />
      <div className="mt-8 space-y-6 rounded-2xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] p-6 shadow-sm">
        <div>
          <Skeleton className="h-4 w-20 rounded" />
          <Skeleton className="mt-2 h-11 w-full rounded-xl" />
        </div>
        <div>
          <Skeleton className="h-4 w-16 rounded" />
          <Skeleton className="mt-2 h-24 w-full rounded-xl" />
        </div>
        <div>
          <Skeleton className="h-4 w-24 rounded" />
          <Skeleton className="mt-2 h-11 w-full rounded-xl" />
        </div>
        <Skeleton className="h-11 w-40 rounded-xl" />
      </div>
    </main>
  );
}

/** Recipe new/edit: long form. */
export function RecipeFormPageSkeleton() {
  return (
    <main className="flex-1 bg-white px-4 py-12 dark:bg-[var(--background)] sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto w-full max-w-2xl space-y-8">
        <Skeleton className="h-4 w-64 rounded-lg" />
        <Skeleton className="h-4 w-24 rounded-full" />
        <Skeleton className="h-10 w-48 max-w-full rounded-xl" />
        <Skeleton className="h-4 w-full max-w-md rounded-lg" />
        <div className="space-y-8">
          <div>
            <Skeleton className="h-4 w-24 rounded" />
            <Skeleton className="mt-2 h-11 w-full rounded-xl" />
          </div>
          <div>
            <Skeleton className="h-4 w-28 rounded" />
            <Skeleton className="mt-2 h-24 w-full rounded-xl" />
          </div>
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-[var(--recipehub-border)] p-4 shadow-sm">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Skeleton className="h-11 flex-1 rounded-xl" />
                <Skeleton className="h-11 w-full rounded-xl sm:w-36" />
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-3 pt-4">
          <Skeleton className="h-12 w-40 rounded-full" />
          <Skeleton className="h-12 w-28 rounded-full" />
        </div>
      </div>
    </main>
  );
}

/** Recipe detail article. */
export function RecipeDetailSkeleton() {
  return (
    <main className="flex-1 bg-white px-4 py-12 dark:bg-[var(--background)] sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto w-full max-w-2xl space-y-6">
        <Skeleton className="h-4 w-56 rounded-lg" />
        <Skeleton className="h-12 w-full max-w-xl rounded-xl" />
        <Skeleton className="h-24 w-full rounded-xl" />
        <div className="flex gap-2">
          <Skeleton className="h-7 w-16 rounded-full" />
          <Skeleton className="h-7 w-20 rounded-full" />
        </div>
        <Skeleton className="aspect-video w-full max-w-xl rounded-2xl" />
        <Skeleton className="h-32 w-full rounded-2xl border border-[var(--recipehub-border)]" />
        <Skeleton className="h-8 w-40 rounded-lg" />
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-8 w-32 rounded-lg" />
        <Skeleton className="h-48 w-full rounded-xl" />
      </div>
    </main>
  );
}

/** Auth: centered card. */
export function AuthCardSkeleton() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] p-6 shadow-sm sm:p-8">
      <Skeleton className="h-8 w-48 rounded-lg" />
      <Skeleton className="mt-3 h-4 w-full rounded" />
      <div className="mt-6 space-y-4">
        <div>
          <Skeleton className="h-4 w-16 rounded" />
          <Skeleton className="mt-2 h-11 w-full rounded-xl" />
        </div>
        <div>
          <Skeleton className="h-4 w-20 rounded" />
          <Skeleton className="mt-2 h-11 w-full rounded-xl" />
        </div>
        <Skeleton className="h-11 w-full rounded-xl" />
      </div>
    </div>
  );
}
