import { DashboardSkeleton, LoadingStatus } from "@/components/loading/loading-shell";

export default function DashboardLoading() {
  return (
    <>
      <LoadingStatus />
      <DashboardSkeleton />
    </>
  );
}
