"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { StatTile } from "@/components/ui/StatTile";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Icon } from "@/components/ui/Icon";

const STATS = [
  { label: "Sisters in Ministry", value: 312, icon: "diversity_3", trend: "+6 this month", trendUp: true },
  { label: "Active Members", value: 248, icon: "favorite", trend: "79% engaged", trendUp: true },
  { label: "Programs This Month", value: 4, icon: "volunteer_activism", trend: "All on track", trendUp: true },
];

const PROGRAMS = [
  { id: 1, title: "Women's Prayer Breakfast", date: "Sat, Oct 19", time: "8:00 AM", loc: "Fellowship Hall" },
  { id: 2, title: "Hospital Visitations", date: "Wed, Oct 23", time: "2:00 PM", loc: "Kenyatta Hospital" },
  { id: 3, title: "Marriage Enrichment Workshop", date: "Sat, Oct 26", time: "10:00 AM", loc: "Conference Room" },
  { id: 4, title: "Outreach to Widows", date: "Sun, Oct 27", time: "3:00 PM", loc: "Community Center" },
];

const PRAYER = [
  { name: "Sister Grace Akinyi", request: "Healing for my mother" },
  { name: "Sister Faith Wanjiru", request: "Provision for school fees" },
  { name: "Sister Hope Njoki", request: "Strength in marriage" },
];

export default function WomensMinistry() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Women's Ministry" subtitle="She is clothed with strength" icon="diversity_3" iconFilled />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">Welcome, Sister</h2>
          <p className="text-sm text-on-surface-variant">Building one another up in love</p>
        </section>

        <section>
          <SectionTitle title="Ministry Overview" />
          <div className="grid grid-cols-3 gap-3">
            {STATS.map((s) => (
              <StatTile key={s.label} {...s} />
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Upcoming Programs" action="Add" />
          <div className="flex flex-col gap-3">
            {PROGRAMS.map((p) => (
              <NeoCard key={p.id} className="p-4 flex items-center gap-4 transition-token hover:shadow-elevation-1">
                <div className="size-12 rounded-xl neo-pressed flex items-center justify-center text-tertiary shrink-0">
                  <Icon name="volunteer_activism" size="md" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-on-surface text-sm">{p.title}</p>
                  <p className="text-xs text-on-surface-variant mt-0.5">{p.date} &middot; {p.time}</p>
                  <p className="text-xs text-on-surface-variant">{p.loc}</p>
                </div>
                <Icon name="chevron_right" size="md" className="text-on-surface-variant" />
              </NeoCard>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Prayer Requests" icon="favorite" action="Submit" />
          <div className="flex flex-col gap-3">
            {PRAYER.map((p, i) => (
              <NeoCard key={i} className="p-4">
                <p className="font-semibold text-on-surface text-sm">{p.name}</p>
                <p className="text-xs text-on-surface-variant mt-1 italic">&ldquo;{p.request}&rdquo;</p>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
