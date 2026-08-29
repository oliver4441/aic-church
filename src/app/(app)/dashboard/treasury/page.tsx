"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { StatTile } from "@/components/ui/StatTile";
import { SectionTitle } from "@/components/ui/SectionTitle";

const STATS = [
  { label: "Sept Tithes", value: "K 245K", icon: "volunteer_activism", trend: "+4%", trendUp: true },
  { label: "Sept Offerings", value: "K 178K", icon: "redeem", trend: "+2%", trendUp: true },
  { label: "Building Fund", value: "K 1.2M", icon: "account_balance", trend: "12% to goal", trendUp: true },
];

const TRANSACTIONS = [
  { id: 1, name: "Anonymous", amount: 50000, method: "M-Pesa", date: "Oct 13" },
  { id: 2, name: "Sarah K.", amount: 10000, method: "Cash", date: "Oct 13" },
  { id: 3, name: "Daniel M.", amount: 5000, method: "Bank", date: "Oct 12" },
  { id: 4, name: "Anonymous", amount: 20000, method: "M-Pesa", date: "Oct 12" },
  { id: 5, name: "Joseph O.", amount: 7500, method: "M-Pesa", date: "Oct 11" },
];

const fmt = (n: number) => `K ${n.toLocaleString()}`;

export default function Treasury() {
  const total = TRANSACTIONS.reduce((a, b) => a + b.amount, 0);

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Treasury" icon="account_balance" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">Treasury</h2>
          <p className="text-sm text-on-surface-variant">Church finances and giving</p>
        </section>

        <NeoCard className="p-6 bg-primary text-on-primary">
          <p className="text-xs uppercase tracking-wider opacity-80 mb-1">This Week</p>
          <h2 className="text-3xl font-bold mb-1">{fmt(total)}</h2>
          <p className="text-sm opacity-90">{TRANSACTIONS.length} transactions</p>
        </NeoCard>

        <section>
          <SectionTitle title="September Totals" />
          <div className="grid grid-cols-3 gap-3">
            {STATS.map((s) => (
              <StatTile key={s.label} {...s} />
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Recent Transactions" action="Export" />
          <div className="flex flex-col gap-2">
            {TRANSACTIONS.map((t) => (
              <NeoCard key={t.id} className="p-4 flex items-center gap-3">
                <div className="size-10 rounded-full neo-raised flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-lg">
                    {t.method === "M-Pesa" ? "phone_android" : t.method === "Cash" ? "payments" : "account_balance"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-on-surface text-sm">{t.name}</p>
                  <p className="text-xs text-on-surface-variant">{t.method} &middot; {t.date}</p>
                </div>
                <p className="font-bold text-on-surface">{fmt(t.amount)}</p>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
