"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { StatTile } from "@/components/ui/StatTile";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Icon } from "@/components/ui/Icon";

const STATS = [
  { label: "Total Members", value: 1247, icon: "groups", trend: "+12 this month", trendUp: true },
  { label: "Today's Attendance", value: 542, icon: "how_to_reg", trend: "+8% vs avg", trendUp: true },
  { label: "Youth Attendance", value: 184, icon: "diversity_3", trend: "-2% vs avg", trendUp: false },
];

const ATTENTION = [
  { id: 1, type: "approval", title: "Event Approval Request", subtitle: "Mission Trip to Mombasa", meta: "Submitted by Sarah K. &middot; 2h ago" },
  { id: 2, type: "followup", title: "Follow-up: Hospital visit", subtitle: "Brother John Mwangi", meta: "Marked urgent &middot; 1d ago" },
  { id: 3, type: "approval", title: "Sermon notes for review", subtitle: "Sunday, October 13th", meta: "Submitted by Pastor Eli &middot; 1d ago" },
];

const FEED = [
  { time: "2h", title: "Mothers' Union meeting concluded", body: "20 attended. Next meeting: Nov 5." },
  { time: "5h", title: "New member added: Joseph Otieno", body: "Recommended by Daniel K." },
  { time: "1d", title: "Treasury report submitted", body: "September giving: KES 423,500." },
  { time: "2d", title: "Youth retreat finalized", body: "Nov 22-24, Naivasha. 58 registered." },
];

export default function PastorDashboard() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Pastor" subtitle="Good morning, Pastor Eli" icon="church" iconFilled />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">Good morning, Pastor</h2>
          <p className="text-sm text-on-surface-variant">Here is what is happening today</p>
        </section>

        <section>
          <SectionTitle title="Overview" icon="dashboard" />
          <div className="grid grid-cols-2 gap-3">
            {STATS.slice(0, 2).map((s) => (
              <StatTile key={s.label} {...s} />
            ))}
            <div className="col-span-2">
              <StatTile {...STATS[2]} />
            </div>
          </div>
        </section>

        <section>
          <SectionTitle title="Needs Your Attention" icon="notifications_active" action="View all" />
          <div className="flex flex-col gap-3">
            {ATTENTION.map((a) => (
              <NeoCard key={a.id} className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`size-10 rounded-full neo-raised flex items-center justify-center shrink-0 ${a.type === "approval" ? "text-primary" : "text-tertiary"}`}>
                    <Icon name={a.type === "approval" ? "approval" : "favorite"} size="md" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-on-surface text-sm">{a.title}</p>
                    <p className="text-xs text-on-surface-variant mt-0.5">{a.subtitle}</p>
                    <p className="text-[11px] text-on-surface-variant mt-1" dangerouslySetInnerHTML={{ __html: a.meta }} />
                  </div>
                  <Icon name="chevron_right" size="md" className="text-on-surface-variant" />
                </div>
              </NeoCard>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Ministry Activity" icon="church" />
          <div className="flex flex-col gap-3 stagger-children">
            {FEED.map((f, i) => (
              <NeoCard key={i} className="p-4 flex items-start gap-3 transition-token hover:shadow-elevation-1">
                <div className="size-8 rounded-full neo-pressed flex items-center justify-center text-primary text-xs font-bold shrink-0">
                  {f.time}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-on-surface text-sm">{f.title}</p>
                  <p className="text-xs text-on-surface-variant mt-0.5">{f.body}</p>
                </div>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
