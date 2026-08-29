"use client";
import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useToast } from "@/components/ui/Toast";

const AMOUNTS = [500, 1000, 2500, 5000, 10000];
const METHODS = [
  { id: "mpesa", label: "M-Pesa", icon: "phone_android" },
  { id: "card", label: "Card", icon: "credit_card" },
  { id: "bank", label: "Bank", icon: "account_balance" },
];
const CATEGORIES = [
  { id: "tithe", label: "Tithe" },
  { id: "offering", label: "Offering" },
  { id: "building", label: "Building Fund" },
  { id: "missions", label: "Missions" },
];

export default function Connect() {
  const [amount, setAmount] = useState(1000);
  const [method, setMethod] = useState("mpesa");
  const [category, setCategory] = useState("tithe");
  const toast = useToast();

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Give" icon="favorite" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1">Give</h2>
          <p className="text-sm text-on-surface-variant">Your generosity makes ministry possible</p>
        </section>

        <NeoCard className="p-6 text-center">
          <p className="text-xs uppercase tracking-wider text-on-surface-variant mb-2">Amount</p>
          <p className="text-4xl font-bold text-primary mb-4">K {amount.toLocaleString()}</p>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {AMOUNTS.map((a) => (
              <button
                key={a}
                onClick={() => setAmount(a)}
                className={`py-2.5 rounded-xl text-sm font-semibold neo-raised neo-interactive ${
                  amount === a ? "bg-primary text-on-primary" : "bg-background text-on-surface"
                }`}
                type="button"
              >
                K {a.toLocaleString()}
              </button>
            ))}
          </div>
          <button className="text-xs text-primary font-semibold" type="button">Custom Amount</button>
        </NeoCard>

        <section>
          <SectionTitle title="Category" />
          <div className="grid grid-cols-2 gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`p-3 rounded-xl neo-raised neo-interactive text-sm font-semibold ${
                  category === c.id ? "bg-primary text-on-primary" : "bg-background text-on-surface"
                }`}
                type="button"
              >
                {c.label}
              </button>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Method" />
          <div className="grid grid-cols-3 gap-2">
            {METHODS.map((m) => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`p-4 rounded-xl neo-raised neo-interactive flex flex-col items-center gap-2 ${
                  method === m.id ? "text-primary" : "text-on-surface-variant"
                }`}
                type="button"
              >
                <span className="material-symbols-outlined text-2xl">{m.icon}</span>
                <span className="text-xs font-semibold">{m.label}</span>
              </button>
            ))}
          </div>
        </section>

        <button onClick={() => toast.success(`Thank you for your generous giving of K ${amount.toLocaleString()}! 🙏`)} className="w-full bg-primary text-on-primary font-bold py-4 rounded-full neo-raised neo-interactive" type="button">
          Give K {amount.toLocaleString()}
        </button>

        <p className="text-xs text-on-surface-variant text-center">All transactions are secure and encrypted. Tax receipt will be sent to your email.</p>
      </div>
    </main>
  );
}
