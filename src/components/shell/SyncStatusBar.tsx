"use client";

import { Icon } from "@/components/ui/Icon";
import { useSync } from "@/lib/sync-context";

export function SyncStatusBar({ className = "" }: { className?: string }) {
  const { pendingCount, isOnline, isSyncing, sync } = useSync();

  let status: "synced" | "syncing" | "offline" | "pending";
  if (isSyncing) {
    status = "syncing";
  } else if (!isOnline) {
    status = "offline";
  } else if (pendingCount > 0) {
    status = "pending";
  } else {
    status = "synced";
  }

  const content = () => {
    switch (status) {
      case "syncing":
        return (
          <>
            <span className="animate-spin">
              <Icon name="sync" size="sm" />
            </span>
            <span className="text-primary font-medium">Syncing…</span>
          </>
        );
      case "offline":
        return (
          <>
            <Icon name="cloud_off" size="sm" />
            <span className="text-error font-medium">
              Offline{pendingCount > 0 ? ` — ${pendingCount} pending` : ""}
            </span>
          </>
        );
      case "pending":
        return (
          <>
            <Icon name="cloud_upload" size="sm" />
            <span className="text-tertiary font-medium">
              {pendingCount} pending
            </span>
          </>
        );
      case "synced":
      default:
        return (
          <>
            <Icon name="check_circle" size="sm" />
            <span className="text-on-surface-variant/60">Synced</span>
          </>
        );
    }
  };

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-center gap-1.5 h-8 px-4 bg-surface-high border-b border-outline-variant safe-top ${className}`}
    >
      <div className="flex items-center gap-1.5 transition-token">
        {content()}
      </div>
      {isOnline && !isSyncing && (
        <button
          onClick={sync}
          type="button"
          className="ml-2 text-xs font-medium text-primary opacity-80 hover:opacity-100 transition-token"
        >
          Sync now
        </button>
      )}
    </div>
  );
}
