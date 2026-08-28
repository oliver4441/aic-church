"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

const MEMBERS = [
  { id: 1, name: "Sarah Kamau", role: "Elder", since: "2015", group: "Leadership" },
  { id: 2, name: "Daniel Mutua", role: "Deacon", since: "2018", group: "Finance" },
  { id: 3, name: "Grace Wanjiku", role: "Member", since: "2021", group: "Women's Ministry" },
  { id: 4, name: "Joseph Otieno", role: "Member", since: "2019", group: "Choir" },
  { id: 5, name: "Mary Akinyi", role: "Member", since: "2022", group: "Youth" },
  { id: 6, name: "Peter Kiptoo", role: "Member", since: "2020", group: "Ushering" },
];

const GROUPS = [
  { name: "Choir", count: 24 },
  { name: "Ushering", count: 18 },
  { name: "Youth", count: 89 },
  { name: "Women's Ministry", count: 312 },
  { name: "Men's Fellowship", count: 45 },
];

export default function Members() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Members" icon="groups" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1">Members</h2>
          <p className="text-sm text-on-surface-variant">{MEMBERS.length} members found</p>
        </section>

        <section>
          <SectionTitle title="Ministry Groups" />
          <div className="flex flex-wrap gap-2">
            {GROUPS.map((g) => (
              <span key={g.name} className="px-3 py-1.5 rounded-full neo-raised text-xs font-semibold text-on-surface">
                {g.name} <span className="text-primary">({g.count})</span>
              </span>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Directory" />
          <div className="flex flex-col gap-2">
            {MEMBERS.map((m) => (
              <NeoCard key={m.id} className="p-4 flex items-center gap-3">
                <div className="size-12 rounded-full neo-pressed flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-xl">person</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-on-surface text-sm">{m.name}</p>
                  <p className="text-xs text-on-surface-variant">{m.role} &middot; Since {m.since}</p>
                  <p className="text-xs text-primary font-semibold mt-0.5">{m.group}</p>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant text-xl">chevron_right</span>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
