"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { PageContainer } from "./PageContainer";
import { BottomNav } from "./BottomNav";
import { SyncStatusBar } from "./SyncStatusBar";
import { getRole } from "@/lib/auth";
import type { Role } from "@/lib/auth";
import { seedDatabase } from "@/lib/db";
import { ToastProvider } from "@/components/ui/Toast";
import { SyncProvider } from "@/lib/sync-context";

const HIDE_NAV_ROUTES = ["/login"];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [role, setRole] = useState<Role | null>(null);

  useEffect(() => {
    // Seed offline-first data on first visit
    seedDatabase();
  }, []);

  useEffect(() => {
    const update = () => {
      const r = getRole() as Role | null;
      setRole(r);
    };
    update();
    // listen for storage changes & custom events (login/logout)
    window.addEventListener("storage", update);
    window.addEventListener("aic:auth-change", update);
    // also poll cookie on focus
    window.addEventListener("focus", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("aic:auth-change", update);
      window.removeEventListener("focus", update);
    };
  }, [pathname]);

  const hideNav = HIDE_NAV_ROUTES.some(
    (r) => pathname === r || pathname.startsWith(r + "/")
  );
  const showNav = !hideNav && role !== null;

  return (
    <SyncProvider>
      <ToastProvider>
        <SyncStatusBar />
        <PageContainer>
          {children}
          {showNav && <BottomNav role={role ?? undefined} />}
        </PageContainer>
      </ToastProvider>
    </SyncProvider>
  );
}
