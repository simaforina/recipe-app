const features = [
  {
    title: "Recipe CRUD",
    description:
      "Title, description, ingredients, steps, images, tags, and author—all structured so your recipes look great and stay easy to edit.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
      </svg>
    ),
  },
  {
    title: "Social",
    description:
      "Like recipes you love, leave comments, and bookmark saves for meal planning later. User profiles show avatars, bios, and collections.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
      </svg>
    ),
  },
  {
    title: "Discovery",
    description:
      "A global feed plus search by title, ingredients, and tags. Filter by diet, time, and difficulty so you find the right dish fast.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
      </svg>
    ),
  },
];

export function FeatureGrid() {
  return (
    <section
      id="features"
      className="scroll-mt-16 border-b border-[var(--recipehub-border)] px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="features-heading"
            className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl"
          >
            Everything in one place
          </h2>
          <p className="mt-4 text-lg text-[var(--recipehub-muted)]">
            Built for home cooks, health-focused eaters, families, and bloggers—
            with room to grow into ratings, follows, and AI suggestions.
          </p>
        </div>
        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {features.map((f) => (
            <li
              key={f.title}
              className="rounded-2xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-[var(--recipehub-primary)] dark:bg-orange-950/50 dark:text-[var(--recipehub-primary)]">
                {f.icon}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-[var(--foreground)]">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-[var(--recipehub-muted)]">{f.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
