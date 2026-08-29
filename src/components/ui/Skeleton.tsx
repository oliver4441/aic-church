"use client";

/** Shimmer animation base */
function Shimmer({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-surface-container-highest ${className}`}
    />
  );
}

/** Page header skeleton */
export function SkeletonHeader() {
  return (
    <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-outline-variant px-6 py-4 flex items-center gap-3">
      <Shimmer className="size-9 rounded-full" />
      <div className="flex flex-col gap-1.5">
        <Shimmer className="h-4 w-24" />
        <Shimmer className="h-3 w-16" />
      </div>
    </div>
  );
}

/** Card skeleton */
export function SkeletonCard({ lines = 3 }: { lines?: number }) {
  return (
    <div className="bg-surface rounded-2xl p-5 neo-raised">
      <div className="flex flex-col gap-3">
        {Array.from({ length: lines }).map((_, i) => (
          <Shimmer key={i} className={`h-4 ${i === lines - 1 ? "w-2/3" : "w-full"}`} />
        ))}
      </div>
    </div>
  );
}

/** Stat tile skeleton */
export function SkeletonStat() {
  return (
    <div className="bg-surface rounded-2xl p-4 neo-raised">
      <div className="flex items-center justify-between mb-3">
        <Shimmer className="size-6 rounded" />
        <Shimmer className="h-3 w-12 rounded" />
      </div>
      <Shimmer className="h-7 w-20 mb-1" />
      <Shimmer className="h-3 w-16" />
    </div>
  );
}

/** List item skeleton */
export function SkeletonListItem() {
  return (
    <div className="bg-surface rounded-2xl p-4 neo-raised flex items-center gap-3">
      <Shimmer className="size-12 rounded-full shrink-0" />
      <div className="flex-1 flex flex-col gap-2">
        <Shimmer className="h-4 w-3/4" />
        <Shimmer className="h-3 w-1/2" />
      </div>
      <Shimmer className="size-6 rounded shrink-0" />
    </div>
  );
}

/** Card list skeleton */
export function SkeletonList({ count = 4 }: { count?: number }) {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonListItem key={i} />
      ))}
    </div>
  );
}

const gridColsMap: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};

/** Grid skeleton (for stat tiles or quick actions) */
export function SkeletonGrid({ count = 4, cols = 2 }: { count?: number; cols?: number }) {
  return (
    <div
      role="status"
      aria-busy="true"
      className={`grid ${gridColsMap[cols] ?? "grid-cols-2"} gap-3`}
    >
      <span className="sr-only">Loading…</span>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonStat key={i} />
      ))}
    </div>
  );
}

/** Full page skeleton */
export function SkeletonPage() {
  return (
    <div className="min-h-screen bg-background text-on-background pb-24">
      <SkeletonHeader />
      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6">
        {/* Title area */}
        <div className="flex flex-col gap-2">
          <Shimmer className="h-7 w-48" />
          <Shimmer className="h-4 w-32" />
        </div>
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <SkeletonStat />
          <SkeletonStat />
        </div>
        {/* List */}
        <div className="flex flex-col gap-1">
          <Shimmer className="h-4 w-28 mb-2" />
          <SkeletonList count={3} />
        </div>
      </div>
    </div>
  );
}

/** Verse skeleton */
export function SkeletonVerse() {
  return (
    <div className="bg-surface rounded-2xl p-5 neo-raised">
      <div className="flex items-center justify-between mb-4">
        <Shimmer className="h-4 w-24" />
        <Shimmer className="size-8 rounded-full" />
      </div>
      <Shimmer className="h-5 w-full mb-2" />
      <Shimmer className="h-5 w-4/5 mb-2" />
      <Shimmer className="h-5 w-3/5 mb-4" />
      <div className="flex justify-end">
        <Shimmer className="h-3 w-20" />
      </div>
    </div>
  );
}

/** Sermon card skeleton */
export function SkeletonSermon() {
  return (
    <div className="bg-surface rounded-2xl neo-raised overflow-hidden">
      <Shimmer className="h-36 w-full rounded-none" />
      <div className="p-4 flex flex-col gap-2">
        <Shimmer className="h-3 w-16" />
        <Shimmer className="h-5 w-3/4" />
        <Shimmer className="h-3 w-1/2" />
        <div className="flex gap-1 mt-1">
          <Shimmer className="h-5 w-12 rounded-full" />
          <Shimmer className="h-5 w-14 rounded-full" />
        </div>
      </div>
    </div>
  );
}