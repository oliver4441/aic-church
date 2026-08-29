"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_BY_ROLE, getNavForRole } from "@/lib/roles";
import type { Role } from "@/lib/auth";

export function BottomNav({ role = "MEMBER" }: { role?: Role }) {
  const pathname = usePathname();
  const items = getNavForRole(role) ?? NAV_BY_ROLE.MEMBER;

  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 bg-surface-container border-t border-outline-variant safe-bottom">
      <div className="max-w-md mx-auto flex items-stretch justify-around px-2 pt-2 pb-2">
        {items.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 flex-1 py-1 rounded-full transition-colors ${active ? "bg-primary-container" : ""}`}
              aria-label={item.label}
            >
              <span
                className={`material-symbols-outlined text-[24px] ${
                  active
                    ? "text-primary"
                    : "text-on-surface-variant"
                }`}
                style={
                  active
                    ? {
                        fontVariationSettings:
                          '"FILL" 1, "wght" 600, "GRAD" 0, "opsz" 24',
                      }
                    : undefined
                }
              >
                {item.icon}
              </span>
              <span
                className={`text-[11px] font-semibold ${
                  active ? "text-primary" : "text-on-surface-variant"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
