"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { StatTile } from "@/components/ui/StatTile";
import { SectionTitle } from "@/components/ui/SectionTitle";

const STATS = [
  { label: "This Month", value: "K 423K", icon: "trending_up", trend: "+8%", trendUp: true },
  { label: "Building Fund", value: "K 1.2M", icon: "account_balance", trend: "12% to goal", trendUp: true },
];

const RECENT_GIVING = [
  { id: 1, name: "Anonymous", amount: 50000, method: "M-Pesa", date: "Oct 13", category: "Tithe" },
  { id: 2, name: "Sarah K.", amount: 10000, method: "Cash", date: "Oct 13", category: "Offering" },
  { id: 3, name: "Daniel M.", amount: 5000, method: "Bank", date: "Oct 12", category: "Building Fund" },
  { id: 4, name: "Anonymous", amount: 20000, method: "M-Pesa", date: "Oct 12", category: "Missions" },
  { id: 5, name: "Joseph O.", amount: 7500, method: "M-Pesa", date: "Oct 11", category: "Tithe" },
  { id: 6, name: "Grace W.", amount: 3000, method: "Cash", date: "Oct 11", category: "Offering" },
];

const fmt = (n: number) => `K ${n.toLocaleString()}`;
const total = RECENT_GIVING.reduce((a, b) => a + b.amount, 0);

const METHODS = [
  { id: "mpesa", label: "M-Pesa", icon: "phone_android", desc: "Pay via Lipa Na M-Pesa" },
  { id: "card", label: "Card", icon: "credit_card", desc: "Visa, Mastercard" },
  { id: "bank", label: "Bank Transfer", icon: "account_balance", desc: "Direct deposit" },
];

export default function OfferingsPage() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Offerings" icon="payments" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1">
            Offerings
          </h2>
          <p className="text-sm text-on-surface-variant">
            Giving records and new contributions
          </p>
        </section>

        <NeoCard className="p-6 bg-primary text-on-primary">
          <p className="text-xs uppercase tracking-wider opacity-80 mb-1">
            This Month&apos;s Giving
          </p>
          <h2 className="text-3xl font-bold mb-1">{fmt(total)}</h2>
          <p className="text-sm opacity-90">
            {RECENT_GIVING.length} transactions
          </p>
        </NeoCard>

        <section>
          <SectionTitle title="Summary" />
          <div className="grid grid-cols-2 gap-3">
            {STATS.map((s) => (
              <StatTile key={s.label} {...s} />
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Give Now" icon="volunteer_activism" />
          <div className="flex flex-col gap-2">
            {METHODS.map((m) => (
              <button
                key={m.id}
                className="neo-raised neo-interactive p-4 rounded-xl flex items-center gap-3 text-left"
                type="button"
              >
                <div className="size-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-lg">
                    {m.icon}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-on-surface text-sm">
                    {m.label}
                  </p>
                  <p className="text-xs text-on-surface-variant">{m.desc}</p>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant">
                  chevron_right
                </span>
              </button>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Recent Giving" action="View all" />
          <div className="flex flex-col gap-2">
            {RECENT_GIVING.map((g) => (
              <NeoCard key={g.id} className="p-4 flex items-center gap-3">
                <div className="size-10 rounded-full neo-raised flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-lg">
                    {g.method === "M-Pesa"
                      ? "phone_android"
                      : g.method === "Cash"
                        ? "payments"
                        : "account_balance"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-on-surface text-sm">
                    {g.name}
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    {g.category} &middot; {g.method} &middot; {g.date}
                  </p>
                </div>
                <p className="font-bold text-primary text-sm">{fmt(g.amount)}</p>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}