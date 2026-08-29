"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { StatTile } from "@/components/ui/StatTile";
import { SectionTitle } from "@/components/ui/SectionTitle";

const STATS = [
  { label: "Total Income", value: "K 423K", icon: "trending_up", trend: "+8%", trendUp: true },
  { label: "Total Expenses", value: "K 285K", icon: "trending_down", trend: "-3%", trendUp: false },
  { label: "Net Balance", value: "K 138K", icon: "savings", trend: "+5%", trendUp: true },
  { label: "Building Fund", value: "K 1.2M", icon: "account_balance", trend: "12% to goal", trendUp: true },
];

const EXPENSES = [
  { name: "Pastoral Stipend", amount: 85000, category: "Staff" },
  { name: "Facility Maintenance", amount: 32000, category: "Building" },
  { name: "Utilities", amount: 18500, category: "Operations" },
  { name: "Outreach Programs", amount: 24000, category: "Missions" },
  { name: "Equipment", amount: 12000, category: "Operations" },
];

const fmt = (n: number) => `K ${n.toLocaleString()}`;

export default function TreasuryDashboard() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Treasury Dashboard" icon="account_balance" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">Treasury</h2>
          <p className="text-sm text-on-surface-variant">September 2024 finances</p>
        </section>

        <section>
          <SectionTitle title="September Summary" />
          <div className="grid grid-cols-2 gap-3">
            {STATS.map((s) => (
              <StatTile key={s.label} {...s} />
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Recent Expenses" action="View all" />
          <div className="flex flex-col gap-2">
            {EXPENSES.map((e, i) => (
              <NeoCard key={i} className="p-4 flex items-center gap-3">
                <div className="size-10 rounded-full neo-pressed flex items-center justify-center text-tertiary shrink-0">
                  <span className="material-symbols-outlined text-lg">receipt_long</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-on-surface text-sm">{e.name}</p>
                  <p className="text-xs text-on-surface-variant">{e.category}</p>
                </div>
                <p className="text-sm font-bold text-on-surface">{fmt(e.amount)}</p>
              </NeoCard>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-3">
          <button className="neo-raised neo-interactive py-3 rounded-xl font-semibold text-on-surface" type="button">
            Add Expense
          </button>
          <button className="bg-primary text-on-primary neo-raised neo-interactive py-3 rounded-xl font-semibold" type="button">
            Export PDF
          </button>
        </div>
      </div>
    </main>
  );
}
