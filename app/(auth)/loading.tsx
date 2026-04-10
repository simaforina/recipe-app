import { AuthCardSkeleton, LoadingStatus } from "@/components/loading/loading-shell";

export default function AuthLoading() {
  return (
    <>
      <LoadingStatus />
      <AuthCardSkeleton />
    </>
  );
}
