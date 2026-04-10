import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-col bg-[var(--background)]">
      <header className="border-b border-[var(--recipehub-border)] bg-[var(--background)]/90 px-4 py-4 backdrop-blur-xl sm:px-6">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 font-semibold tracking-tight text-[var(--foreground)]"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--recipehub-primary)] text-xs font-bold text-white shadow-sm shadow-blue-600/20 transition-transform group-hover:scale-[1.02]"
            aria-hidden
          >
            RH
          </span>
          <span className="text-[var(--recipehub-primary)]">RecipeHub</span>
        </Link>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-10 sm:px-6">
        {children}
      </main>
    </div>
  );
}
