import { FeatureGrid } from "@/components/home/feature-grid";
import { Hero } from "@/components/home/hero";
import { RecipeShowcase } from "@/components/home/recipe-showcase";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-[var(--background)]">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <FeatureGrid />
        <RecipeShowcase />
      </main>
      <SiteFooter />
    </div>
  );
}
