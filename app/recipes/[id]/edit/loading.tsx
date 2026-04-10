import { LoadingStatus, RecipeFormPageSkeleton } from "@/components/loading/loading-shell";

export default function EditRecipeLoading() {
  return (
    <>
      <LoadingStatus />
      <RecipeFormPageSkeleton />
    </>
  );
}
