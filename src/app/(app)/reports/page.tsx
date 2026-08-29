"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

const WEEKS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DATA = [340, 285, 410, 295, 380, 425, 542];
const MAX = Math.max(...DATA);

const TOP_GIVERS = [
  { name: "Anonymous", amount: 245000 },
  { name: "Daniel M.", amount: 89000 },
  { name: "Sarah K.", amount: 45000 },
];

const fmt = (n: number) => `K ${n.toLocaleString()}`;

export default function Reports() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Reports" icon="monitoring" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">Reports</h2>
          <p className="text-sm text-on-surface-variant">Insights and analytics</p>
        </section>

        <NeoCard className="p-6">
          <p className="text-xs uppercase tracking-wider text-on-surface-variant mb-3">Last 7 Days Attendance</p>
          <div className="flex items-end justify-between gap-1 h-32">
            {WEEKS.map((d, i) => (
              <div key={d} className="flex-1 flex flex-col items-center gap-1">
                <div className="text-[10px] font-bold text-on-surface">{DATA[i]}</div>
                <div
                  className="w-full bg-primary rounded-t-md neo-raised"
                  style={{ height: `${(DATA[i] / MAX) * 100}%`, minHeight: "4px" }}
                />
                <div className="text-[10px] font-semibold text-on-surface-variant">{d}</div>
              </div>
            ))}
          </div>
        </NeoCard>

        <section>
          <SectionTitle title="Top Givers" action="See all" />
          <div className="flex flex-col gap-2">
            {TOP_GIVERS.map((g, i) => (
              <NeoCard key={i} className="p-4 flex items-center gap-3">
                <div className="size-10 rounded-full neo-pressed flex items-center justify-center text-primary font-bold shrink-0">
                  {i + 1}
                </div>
                <span className="flex-1 text-sm font-semibold text-on-surface">{g.name}</span>
                <span className="text-sm font-bold text-primary">{fmt(g.amount)}</span>
              </NeoCard>
            ))}
          </div>
        </section>

        <button className="w-full bg-primary text-on-primary font-bold py-4 rounded-full neo-raised neo-interactive" type="button">
          Download Full Report
        </button>
      </div>
    </main>
  );
}
