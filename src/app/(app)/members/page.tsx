"use client";
import { useState, useEffect } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { db } from "@/lib/db";

interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: string;
  joined_at: string;
  group?: string;
}

const FALLBACK_MEMBERS: Member[] = [
  { id: "1", name: "Sarah Kamau", email: "", phone: "", role: "Elder", status: "active", joined_at: "2015", group: "Leadership" },
  { id: "2", name: "Daniel Mutua", email: "", phone: "", role: "Deacon", status: "active", joined_at: "2018", group: "Finance" },
  { id: "3", name: "Grace Wanjiku", email: "", phone: "", role: "Member", status: "active", joined_at: "2021", group: "Women's Ministry" },
  { id: "4", name: "Joseph Otieno", email: "", phone: "", role: "Member", status: "active", joined_at: "2019", group: "Choir" },
  { id: "5", name: "Mary Akinyi", email: "", phone: "", role: "Member", status: "active", joined_at: "2022", group: "Youth" },
  { id: "6", name: "Peter Kiptoo", email: "", phone: "", role: "Member", status: "active", joined_at: "2020", group: "Ushering" },
];

const GROUPS = [
  { name: "Choir", count: 24 },
  { name: "Ushering", count: 18 },
  { name: "Youth", count: 89 },
  { name: "Women's Ministry", count: 312 },
  { name: "Men's Fellowship", count: 45 },
];

export default function Members() {
  const [members, setMembers] = useState<Member[]>(FALLBACK_MEMBERS);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      // Load from Dexie first (offline-first)
      try {
        const cached = await db.members.toArray();
        if (cached.length && !cancelled) {
          setMembers(cached.map((m) => ({
            ...m,
            group: m.metadata ? JSON.parse(m.metadata).group : undefined,
          })));
        }
      } catch {}

      // Then try to fetch from API
      try {
        const res = await fetch("/api/members");
        if (res.ok) {
          const data = (await res.json()) as { members?: Member[] };
          if (data.members?.length && !cancelled) {
            setMembers(data.members);
            // Update Dexie cache
            await db.members.clear();
            await db.members.bulkAdd(
              data.members.map((m) => ({
                id: m.id,
                name: m.name,
                email: m.email || "",
                phone: m.phone || "",
                role: m.role,
                status: m.status,
                joined_at: m.joined_at || "",
                metadata: m.group ? JSON.stringify({ group: m.group }) : "{}",
                updatedAt: new Date().toISOString(),
                synced: true,
              }))
            );
          }
        }
      } catch {
        setIsOffline(true);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Members" icon="groups" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">
            Members
          </h2>
          <p className="text-sm text-on-surface-variant">
            {members.length} members found
          </p>
        </section>

        {isOffline && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-tertiary-container text-on-tertiary-container text-xs font-semibold">
            <span className="material-symbols-outlined text-sm">wifi_off</span>
            Showing cached data
          </div>
        )}

        <section>
          <SectionTitle title="Ministry Groups" />
          <div className="flex flex-wrap gap-2">
            {GROUPS.map((g) => (
              <span
                key={g.name}
                className="px-3 py-1.5 rounded-full neo-raised text-xs font-semibold text-on-surface"
              >
                {g.name} <span className="text-primary">({g.count})</span>
              </span>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Directory" />
          <div className="flex flex-col gap-2">
            {members.map((m) => (
              <NeoCard key={m.id} className="p-4 flex items-center gap-3">
                <div className="size-12 rounded-full neo-pressed flex items-center justify-center text-primary shrink-0">
                  <span className="text-sm font-bold">
                    {m.name
                      .split(" ")
                      .map((p) => p[0])
                      .slice(0, 2)
                      .join("")
                      .toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-on-surface text-sm">
                    {m.name}
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    {m.role} &middot; Since {m.joined_at}
                  </p>
                  {m.group && (
                    <p className="text-xs text-primary font-semibold mt-0.5">
                      {m.group}
                    </p>
                  )}
                </div>
                <span className="material-symbols-outlined text-on-surface-variant text-xl">
                  chevron_right
                </span>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}