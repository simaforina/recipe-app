type SkeletonProps = {
  className?: string;
};

/**
 * Pulse placeholder; pair with Tailwind width/height utilities.
 */
export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-slate-200/90 dark:bg-slate-700/50 ${className}`}
      aria-hidden
    />
  );
}

export function SkeletonText({ className = "" }: SkeletonProps) {
  return <Skeleton className={`h-4 ${className}`} />;
}
