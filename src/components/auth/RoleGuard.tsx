"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { getRole } from "@/lib/auth";
import { isRouteAllowed, getHomeForRole } from "@/lib/roles";
import type { Role } from "@/lib/auth";

type Props = {
  children: React.ReactNode;
  allowAll?: boolean;
};

export function RoleGuard({ children, allowAll = false }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const initialCheckDone = useRef(false);
  const [checked, setChecked] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const role = getRole() as Role | null;
    if (!role) {
      router.replace("/login");
      return;
    }
    if (allowAll) {
      setAllowed(true);
      setChecked(true);
      initialCheckDone.current = true;
      return;
    }
    const ok = isRouteAllowed(role, pathname);
    if (!ok) {
      router.replace(getHomeForRole(role));
      return;
    }
    setAllowed(true);
    setChecked(true);
    initialCheckDone.current = true;
  }, [router, pathname, allowAll]);

  if (!checked && !initialCheckDone.current) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-on-background px-6">
        <div className="flex flex-col items-center gap-3">
          <div className="size-10 rounded-full border-2 border-primary border-t-transparent animate-spin" aria-hidden />
          <span className="text-sm text-on-surface-variant">Checking access…</span>
        </div>
      </div>
    );
  }

  if (!allowed) return null;

  return <>{children}</>;
}
