"use client";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { StatTile } from "@/components/ui/StatTile";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useLanguage } from "@/context/LanguageContext";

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
  const { t, language } = useLanguage();

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title={language === "sw" ? "Kijana & Vijana" : "Youth Ministry"} icon="groups" iconFilled />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">
            {language === "sw" ? "Karibu, Kijana!" : "Welcome, Youth"}
          </h2>
          <p className="text-sm text-on-surface-variant">
            {language === "sw" ? "Kaa umeunganishwa na jamii yako ya vijana" : "Stay connected with your community"}
          </p>
        </section>

        {/* Small Group & Cell Study Card */}
        <section>
          <SectionTitle title={t("studyGuides")} icon="menu_book" />
          <NeoCard className="p-5 flex flex-col gap-3 border-l-4 border-tertiary">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-tertiary-container text-on-tertiary-container">
                {language === "sw" ? "Mwongozo wa Kundi la Seli" : "Youth Cell Study"}
              </span>
              <span className="text-xs text-on-surface-variant">1 Tim 4:12</span>
            </div>
            <h3 className="font-bold text-on-surface text-base">
              {language === "sw" ? "Kuwasaidia Wengine na Kuwa Kielelezo" : "Setting the Example in Faith & Life"}
            </h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              {language === "sw"
                ? "Mtu awaye yote asidharau ujana wako; bali uwe kielelezo kwao waaminio, katika usemi, na mwenendo, na upendo, na roho, na imani, na usafi."
                : "Don't let anyone look down on you because you are young, but set an example for the believers in speech, in conduct, in love, in faith and in purity."}
            </p>
            <div className="p-3 bg-surface-container rounded-xl text-xs space-y-1">
              <p className="font-bold text-primary">{language === "sw" ? "Maswali ya Kutafakari:" : "Reflection Questions:"}</p>
              <p>1. {language === "sw" ? "Inamaanisha nini kuwa kielelezo shuleni au kazini?" : "What does it mean to be an example at school or work?"}</p>
              <p>2. {language === "sw" ? "Ni eneo gani unahitaji Mungu akutie nguvu wiki hii?" : "Which area do you need God's strength in this week?"}</p>
            </div>
          </NeoCard>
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
              <span className="text-xs font-semibold">{t("bible")}</span>
            </Link>
            <Link href="/connect/worship" className="neo-raised neo-interactive rounded-xl p-4 flex flex-col items-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-2xl">auto_awesome</span>
              <span className="text-xs font-semibold">Worship</span>
            </Link>
            <Link href="/prayer" className="neo-raised neo-interactive rounded-xl p-4 flex flex-col items-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-2xl">volunteer_activism</span>
              <span className="text-xs font-semibold">{t("prayer")}</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
