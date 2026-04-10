import { LoadingStatus, ProfileFormSkeleton } from "@/components/loading/loading-shell";

export default function ProfileLoading() {
  return (
    <>
      <LoadingStatus />
      <ProfileFormSkeleton />
    </>
  );
}
