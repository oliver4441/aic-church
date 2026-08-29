"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { StatTile } from "@/components/ui/StatTile";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Icon } from "@/components/ui/Icon";

const STATS = [
  { label: "Total Youth", value: 89, icon: "groups", trend: "+5", trendUp: true },
  { label: "Active Members", value: 71, icon: "how_to_reg", trend: "80%", trendUp: true },
  { label: "Upcoming Events", value: 3, icon: "event", trend: "View", trendUp: true },
  { label: "Baptized", value: 23, icon: "water_drop", trend: "+2", trendUp: true },
];

const YOUTH = [
  { name: "Timothy Ochieng", age: 17, status: "Active", lastSeen: "Today" },
  { name: "Faith Mwende", age: 19, status: "Active", lastSeen: "Today" },
  { name: "David Kiptoo", age: 16, status: "Inactive", lastSeen: "2 weeks ago" },
  { name: "Grace Nasimiyu", age: 18, status: "Active", lastSeen: "Yesterday" },
];

export default function YouthLeader() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Youth Leader" icon="groups" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">Youth Dashboard</h2>
          <p className="text-sm text-on-surface-variant">Manage your youth community</p>
        </section>

        <section>
          <SectionTitle title="Overview" />
          <div className="grid grid-cols-2 gap-3">
            {STATS.map((s) => (
              <StatTile key={s.label} {...s} />
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Members" action="Add" />
          <div className="flex flex-col gap-2">
            {YOUTH.map((y, i) => (
              <NeoCard key={i} className="p-4 flex items-center gap-3 transition-token hover:shadow-elevation-1">
                <div className="size-10 rounded-full neo-pressed flex items-center justify-center text-primary shrink-0">
                  <Icon name="person" size="md" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-on-surface text-sm">{y.name}</p>
                  <p className="text-xs text-on-surface-variant">{y.age} years &middot; {y.lastSeen}</p>
                </div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${y.status === "Active" ? "bg-primary-container text-on-primary-container" : "bg-surface-container text-on-surface-variant"}`}>
                  {y.status}
                </span>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
