"use client";
import { NeoCard } from "./NeoCard";

interface SkeletonScreenProps {
  className?: string;
  variant?: "card" | "list" | "detail";
  count?: number;
}

export function SkeletonScreen({ className = "", variant = "card", count = 6 }: SkeletonScreenProps) {
  if (variant === "card") {
    return (
      <div className={`animate-shimmer rounded-2xl bg-surface-container ${className}`} style={{ height: "200px" }} />
    );
  }

  if (variant === "list") {
    return (
      <div className={`flex flex-col gap-3 ${className}`}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="animate-shimmer rounded-2xl bg-surface-container" style={{ height: "72px" }} />
        ))}
      </div>
    );
  }

  if (variant === "detail") {
    return (
      <div className={`flex flex-col gap-4 ${className}`}>
        <div className="animate-shimmer rounded-2xl bg-surface-container" style={{ height: "48px", width: "60%" }} />
        <div className="animate-shimmer rounded-2xl bg-surface-container" style={{ height: "16px", width: "40%" }} />
        <div className="animate-shimmer rounded-2xl bg-surface-container mt-4" style={{ height: "200px" }} />
        <div className="flex flex-col gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="animate-shimmer rounded-2xl bg-surface-container" style={{ height: "16px", width: `${90 - i * 10}%` }} />
          ))}
        </div>
      </div>
    );
  }

  return null;
}
