"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { StatTile } from "@/components/ui/StatTile";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Icon } from "@/components/ui/Icon";

const STATS = [
  { label: "Enrolled", value: 156, icon: "school", trend: "+8", trendUp: true },
  { label: "Present Today", value: 124, icon: "how_to_reg", trend: "79%", trendUp: true },
  { label: "Classes", value: 6, icon: "meeting_room", trend: "All active", trendUp: true },
  { label: "Teachers", value: 8, icon: "person", trend: "+1", trendUp: true },
];

const CLASSES = [
  { name: "Beginners (Age 3-5)", teacher: "Sister Mary", attendance: 28, capacity: 35, color: "bg-primary" },
  { name: "Primary (Age 6-9)", teacher: "Brother James", attendance: 34, capacity: 40, color: "bg-tertiary" },
  { name: "Juniors (Age 10-12)", teacher: "Sister Grace", attendance: 29, capacity: 35, color: "bg-secondary" },
  { name: "Youth (Age 13-17)", teacher: "Brother David", attendance: 33, capacity: 40, color: "bg-on-surface-variant" },
];

export default function SundaySchool() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Sunday School" icon="school" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">Sunday School</h2>
          <p className="text-sm text-on-surface-variant">Children and youth Christian education</p>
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
          <SectionTitle title="Classes" action="Add class" />
          <div className="flex flex-col gap-3 stagger-children">
            {CLASSES.map((c) => (
              <NeoCard key={c.name} className="p-4 transition-token hover:shadow-elevation-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`size-3 rounded-full ${c.color} shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-on-surface text-sm">{c.name}</p>
                    <p className="text-xs text-on-surface-variant">Teacher: {c.teacher}</p>
                  </div>
                  <span className="text-xs font-bold text-primary">{c.attendance}/{c.capacity}</span>
                </div>
                <div className="h-2 bg-surface-container rounded-full neo-pressed overflow-hidden">
                  <div
                    className={`h-full ${c.color} rounded-full`}
                    style={{ width: `${(c.attendance / c.capacity) * 100}%` }}
                  />
                </div>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
