"use client";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { StatTile } from "@/components/ui/StatTile";
import { SectionTitle } from "@/components/ui/SectionTitle";

const STATS = [
  { label: "Total Youth", value: 89, icon: "diversity_3", trend: "+5 this month", trendUp: true },
  { label: "Active This Month", value: 71, icon: "person", trend: "80% active", trendUp: true },
  { label: "Upcoming Events", value: 3, icon: "event", trend: "Next: Fri 6PM", trendUp: true },
];

const ANNOUNCEMENTS = [
  { id: 1, title: "Youth Fellowship Night", date: "Friday, Oct 18", time: "6:00 PM", loc: "Youth Hall", tag: "Social" },
  { id: 2, title: "Bible Study: Romans 8", date: "Wednesday, Oct 22", time: "5:30 PM", loc: "Room 3", tag: "Bible Study" },
  { id: 3, title: "Annual Youth Retreat", date: "Nov 22-24", time: "All Day", loc: "Naivasha", tag: "Retreat" },
];

export default function YouthHome() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Youth" icon="groups" iconFilled />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">Welcome, Youth</h2>
          <p className="text-sm text-on-surface-variant">Stay connected with your community</p>
        </section>

        <section>
          <SectionTitle title="Quick Stats" />
          <div className="grid grid-cols-3 gap-3 stagger-children">
            {STATS.map((s) => (
              <StatTile key={s.label} {...s} />
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Upcoming Events" action="See all" />
          <div className="flex flex-col gap-3 stagger-children">
            {ANNOUNCEMENTS.map((a) => (
              <NeoCard key={a.id} className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs font-bold uppercase px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container">{a.tag}</span>
                  <span className="text-xs text-on-surface-variant">{a.date}</span>
                </div>
                <p className="font-semibold text-on-surface">{a.title}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="flex items-center gap-1 text-xs text-on-surface-variant">
                    <span className="material-symbols-outlined text-sm">schedule</span>
                    {a.time}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-on-surface-variant">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    {a.loc}
                  </span>
                </div>
              </NeoCard>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Quick Links" />
          <div className="grid grid-cols-3 gap-3 stagger-children">
            <Link href="/bible" className="neo-raised neo-interactive rounded-xl p-4 flex flex-col items-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-2xl">menu_book</span>
              <span className="text-xs font-semibold">Bible</span>
            </Link>
            <Link href="/connect/worship" className="neo-raised neo-interactive rounded-xl p-4 flex flex-col items-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-2xl">auto_awesome</span>
              <span className="text-xs font-semibold">Worship</span>
            </Link>
            <button onClick={() => {}} className="neo-raised neo-interactive rounded-xl p-4 flex flex-col items-center gap-2 text-on-surface-variant" type="button">
              <span className="material-symbols-outlined text-2xl">chat</span>
              <span className="text-xs font-semibold">Group Chat</span>
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
