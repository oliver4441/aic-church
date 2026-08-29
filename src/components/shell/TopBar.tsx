"use client";

import { Role, ROLE_LABELS } from "@/lib/auth";

export function TopBar({
  name,
  role = "MEMBER",
  avatarInitials,
}: {
  name: string;
  role?: Role;
  avatarInitials?: string;
}) {
  const greeting = getGreeting();
  const initials =
    avatarInitials ??
    name
      .split(" ")
      .map((p) => p[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-surface">
      <div className="flex items-center gap-3">
        <div className="size-11 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-base">
          {initials || "A"}
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-xs text-on-surface-variant">{greeting}</span>
          <span className="text-base font-semibold text-on-surface font-display">
            {name}
          </span>
        </div>
      </div>
      <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container text-xs font-semibold uppercase tracking-wide">
        {ROLE_LABELS[role]}
      </span>
    </header>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}
