"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { StatTile } from "@/components/ui/StatTile";
import { SectionTitle } from "@/components/ui/SectionTitle";

const STATS = [
  { label: "Sunday Service", value: 542, icon: "church", trend: "+8%", trendUp: true },
  { label: "Bible Study", value: 124, icon: "menu_book", trend: "+3%", trendUp: true },
  { label: "Youth Fellowship", value: 89, icon: "groups", trend: "+12%", trendUp: true },
  { label: "Women Fellowship", value: 76, icon: "diversity_3", trend: "+2%", trendUp: true },
];

const RECENT = [
  { date: "Sun, Oct 13", service: "Sunday Service", present: 534, expected: 580, rate: 92 },
  { date: "Wed, Oct 9", service: "Bible Study", present: 120, expected: 140, rate: 86 },
  { date: "Fri, Oct 4", service: "Youth Fellowship", present: 85, expected: 90, rate: 94 },
  { date: "Sun, Oct 6", service: "Sunday Service", present: 521, expected: 575, rate: 91 },
];

export default function Attendance() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Attendance" icon="how_to_reg" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1">Attendance</h2>
          <p className="text-sm text-on-surface-variant">Track participation across all services</p>
        </section>

        <section>
          <SectionTitle title="This Week" />
          <div className="grid grid-cols-2 gap-3">
            {STATS.map((s) => (
              <StatTile key={s.label} {...s} />
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Recent Services" action="Export" />
          <div className="flex flex-col gap-3">
            {RECENT.map((r, i) => (
              <NeoCard key={i} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-on-surface text-sm">{r.service}</span>
                  <span className="text-xs text-on-surface-variant">{r.date}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="h-2 bg-surface-container rounded-full overflow-hidden neo-pressed">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${r.rate}%` }} />
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-bold text-on-surface">{r.present}</span>
                    <span className="text-xs text-on-surface-variant"> / {r.expected}</span>
                  </div>
                </div>
                <p className="text-xs text-on-surface-variant mt-2 text-right">{r.rate}% attendance</p>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
