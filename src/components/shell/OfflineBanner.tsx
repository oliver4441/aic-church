"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

export function OfflineBanner({
  children,
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  const [dismissed, setDismissed] = useState(false);
  const isOffline = typeof navigator !== "undefined" && !navigator.onLine;

  if (!isOffline || dismissed) return null;

  return (
    <div
      className={`flex items-center gap-2 px-4 py-2 bg-tertiary/10 text-tertiary ${className}`}
      role="alert"
    >
      <Icon name="wifi_off" size="sm" />
      <span className="text-sm font-medium flex-1">
        {children ?? "You're offline. Some features may be limited."}
      </span>
      <button
        onClick={() => setDismissed(true)}
        type="button"
        className="shrink-0 opacity-70 hover:opacity-100 transition-token"
        aria-label="Dismiss"
      >
        <Icon name="close" size="sm" />
      </button>
    </div>
  );
}
