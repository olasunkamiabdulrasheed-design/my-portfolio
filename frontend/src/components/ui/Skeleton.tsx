import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg border border-white/5 bg-white/[0.05]",
        className,
      )}
      aria-hidden="true"
    />
  );
}
