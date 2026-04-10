import { LoadingStatus, RecipeFormPageSkeleton } from "@/components/loading/loading-shell";

export default function NewRecipeLoading() {
  return (
    <>
      <LoadingStatus />
      <RecipeFormPageSkeleton />
    </>
  );
}
