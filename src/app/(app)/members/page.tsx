"use client";
import { useState, useEffect, useMemo } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SearchBar } from "@/components/ui/SearchBar";
import { SkeletonList } from "@/components/ui/Skeleton";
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
  { id: "7", name: "Rev. James Mwangi", email: "", phone: "", role: "Pastor", status: "active", joined_at: "2010", group: "Leadership" },
  { id: "8", name: "Margaret Nduta", email: "", phone: "", role: "Leader", status: "active", joined_at: "2016", group: "Women's Ministry" },
  { id: "9", name: "Brian Otieno", email: "", phone: "", role: "Member", status: "active", joined_at: "2023", group: "Youth" },
  { id: "10", name: "Linda Akinyi", email: "", phone: "", role: "Youth Leader", status: "active", joined_at: "2020", group: "Youth" },
];

const GROUPS = ["All", "Choir", "Ushering", "Youth", "Women's Ministry", "Men's Fellowship", "Leadership", "Finance"];

export default function Members() {
  const [members, setMembers] = useState<Member[]>(FALLBACK_MEMBERS);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeGroup, setActiveGroup] = useState("All");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const cached = await db.members.toArray();
        if (cached.length && !cancelled) {
          setMembers(cached.map((m) => ({
            ...m,
            group: m.metadata ? JSON.parse(m.metadata).group : undefined,
          })));
        }
      } catch {}
      try {
        const res = await fetch("/api/members");
        if (res.ok) {
          const data = (await res.json()) as { members?: Member[] };
          if (data.members?.length && !cancelled) setMembers(data.members);
        }
      } catch {}
      if (!cancelled) setLoading(false);
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const filtered = useMemo(() => {
    return members.filter((m) => {
      const matchGroup = activeGroup === "All" || m.group === activeGroup;
      const matchSearch = !search ||
        m.name.toLowerCase().includes(search) ||
        m.role.toLowerCase().includes(search) ||
        (m.group && m.group.toLowerCase().includes(search));
      return matchGroup && matchSearch;
    });
  }, [members, activeGroup, search]);

  const groupsWithCounts = useMemo(() => {
    const counts = new Map<string, number>();
    members.forEach((m) => {
      if (m.group) counts.set(m.group, (counts.get(m.group) || 0) + 1);
    });
    return GROUPS.map((g) => ({
      name: g,
      count: g === "All" ? members.length : counts.get(g) || 0,
    }));
  }, [members]);

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Members" icon="groups" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1">Members</h2>
          <p className="text-sm text-on-surface-variant">{filtered.length} of {members.length} members</p>
        </section>

        <SearchBar placeholder="Search members, roles, groups..." onSearch={setSearch} />

        {/* Group filter */}
        <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
          {groupsWithCounts.map((g) => (
            <button
              key={g.name}
              onClick={() => setActiveGroup(g.name)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold neo-raised neo-interactive whitespace-nowrap ${
                activeGroup === g.name ? "bg-primary text-on-primary" : "bg-background text-on-surface"
              }`}
              type="button"
            >
              {g.name} ({g.count})
            </button>
          ))}
        </div>

        {/* Members list */}
        <section>
          <SectionTitle title="Directory" />
          {loading ? (
            <SkeletonList count={5} />
          ) : (
            <div className="flex flex-col gap-2 stagger-children">
              {filtered.map((m) => (
                <NeoCard key={m.id} className="p-4 flex items-center gap-3">
                  <div className="size-12 rounded-full neo-pressed flex items-center justify-center text-primary shrink-0">
                    <span className="text-sm font-bold">
                      {m.name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-on-surface text-sm">{m.name}</p>
                    <p className="text-xs text-on-surface-variant">
                      {m.role} &middot; Since {m.joined_at}
                    </p>
                    {m.group && (
                      <p className="text-xs text-primary font-semibold mt-0.5">{m.group}</p>
                    )}
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant text-xl">chevron_right</span>
                </NeoCard>
              ))}
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <div className="text-center py-12">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant/40">search_off</span>
              <p className="text-sm text-on-surface-variant mt-2">No members found</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}