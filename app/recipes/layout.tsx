import { SiteHeader } from "@/components/home/site-header";

export default function RecipesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-col bg-[var(--background)]">
      <SiteHeader />
      {children}
    </div>
  );
}
