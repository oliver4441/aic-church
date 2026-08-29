"use client";

import Link from "next/link";
import { getRole } from "@/lib/auth";
import { getHubForRole, type HubItem } from "@/lib/roles";
import { NeoCard } from "@/components/ui/NeoCard";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";

export default function ModulesPage() {
  const role = getRole();
  const items = role ? getHubForRole(role) : [];

  return (
    <main className="min-h-screen bg-background text-on-background pb-28">
      <PageHeader title="Modules" icon="apps" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        {items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-sm text-on-surface-variant">Nothing here yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 stagger-children">
            {items.map((item: HubItem) => (
              <Link key={item.href} href={item.href} className="block">
                <NeoCard className="flex flex-col gap-2">
                  <Icon name={item.icon} size="lg" className="text-primary" />
                  <p className="font-semibold text-on-surface text-sm">{item.label}</p>
                  <p className="text-[11px] text-on-surface-variant leading-snug">{item.desc}</p>
                </NeoCard>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
