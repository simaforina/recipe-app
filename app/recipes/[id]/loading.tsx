import { LoadingStatus, RecipeDetailSkeleton } from "@/components/loading/loading-shell";

export default function RecipeDetailLoading() {
  return (
    <>
      <LoadingStatus />
      <RecipeDetailSkeleton />
    </>
  );
}
