import { Fragment } from "react";
import { Hero } from "@/components/home/hero";
import { RecipeHomeSearch } from "@/components/home/recipe-home-search";
import { RecentRecipesFeed } from "@/components/home/recent-recipes-feed";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import {
  getRecentRecipesBatch,
  getSearchRecipesBatch,
  sanitizeRecipeSearchQuery,
} from "@/lib/recipes/recent-feed";
import { getUser } from "@/lib/supabase/get-user";

type HomeProps = {
  searchParams?: Promise<{ q?: string | string[] }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const sp = searchParams ? await searchParams : {};
  const rawQ = typeof sp.q === "string" ? sp.q : Array.isArray(sp.q) ? sp.q[0] ?? "" : "";
  const q = sanitizeRecipeSearchQuery(rawQ);
  const hasSearch = q.length > 0;

  const user = await getUser();
  const feed =
    user != null
      ? hasSearch
        ? await getSearchRecipesBatch(q, 0)
        : await getRecentRecipesBatch(0)
      : null;

  return (
    <div className="flex min-h-full flex-col bg-[var(--background)]">
      <SiteHeader />
      <main className="flex-1">
        {!user ? <Hero /> : null}
        {user && feed ? (
          /*
           * Remount search + feed when toggling search vs recent (or changing q) so client state
           * matches fresh server props — avoids stale results after Clear or "browse latest".
           */
          <Fragment key={hasSearch ? `search-${q}` : "recent-home"}>
            <RecipeHomeSearch initialQuery={hasSearch ? q : ""} />
            <RecentRecipesFeed
              currentUserId={user.id}
              initialItems={feed.items}
              initialHasMore={feed.hasMore}
              variant={hasSearch ? "search" : "recent"}
              searchQuery={hasSearch ? q : undefined}
            />
          </Fragment>
        ) : null}
      </main>
      <SiteFooter signedIn={Boolean(user)} />
    </div>
  );
}
