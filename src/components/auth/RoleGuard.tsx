"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { getRole } from "@/lib/auth";
import { isRouteAllowed, getHomeForRole } from "@/lib/roles";
import { hasCapability } from "@/lib/offices";
import type { Role } from "@/lib/auth";

import type { Capability } from "@/lib/offices";

export type { Capability };

type Props = {
  children: React.ReactNode;
  allowAll?: boolean;
  capability?: Capability;
};

export function RoleGuard({ children, allowAll = false, capability }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const initialCheckDone = useRef(false);
  const [checked, setChecked] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const [role, setRole] = useState<Role | null>(null);

  useEffect(() => {
    const currentRole = getRole() as Role | null;
    setRole(currentRole);
    if (!currentRole) {
      router.replace("/login");
      return;
    }
    if (allowAll) {
      setAllowed(true);
      setChecked(true);
      initialCheckDone.current = true;
      return;
    }
    if (capability) {
      const ok = hasCapability(currentRole, capability);
      if (!ok) {
        setAllowed(false);
        setChecked(true);
        initialCheckDone.current = true;
        return;
      }
      setAllowed(true);
      setChecked(true);
      initialCheckDone.current = true;
      return;
    }
    const ok = isRouteAllowed(currentRole, pathname);
    if (!ok) {
      router.replace(getHomeForRole(currentRole));
      return;
    }
    setAllowed(true);
    setChecked(true);
    initialCheckDone.current = true;
  }, [router, pathname, allowAll, capability]);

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

  if (!allowed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-on-background px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="size-16 rounded-full bg-error/10 text-error flex items-center justify-center">
            <span className="text-2xl">🔒</span>
          </div>
          <h1 className="text-xl font-semibold">This section isn't available for your role</h1>
          <p className="text-sm text-on-surface-variant max-w-xs">
            You don't have the necessary permissions to access this area. Please contact your church administrator if you believe this is an error.
          </p>
          <button
            onClick={() => {
              if (role) {
                router.push(getHomeForRole(role));
              }
            }}
            className="mt-2 px-6 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-medium"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
