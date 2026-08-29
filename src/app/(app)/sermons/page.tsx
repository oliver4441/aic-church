"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

const SERMONS = [
  { id: 1, title: "Walking in Faith", date: "Oct 13, 2024", preacher: "Pastor Eli Kibet", duration: "48 min", series: "Christian Living", tags: ["Faith", "Trust"] },
  { id: 2, title: "The Power of Prayer", date: "Oct 6, 2024", preacher: "Pastor Eli Kibet", duration: "52 min", series: "Christian Living", tags: ["Prayer", "Faith"] },
  { id: 3, title: "Living by the Spirit", date: "Sep 29, 2024", preacher: "Pastor Eli Kibet", duration: "45 min", series: "Galatians", tags: ["Spirit", "Grace"] },
  { id: 4, title: "Freedom in Christ", date: "Sep 22, 2024", preacher: "Rev. Mary Wanjiku", duration: "50 min", series: "Galatians", tags: ["Freedom", "Grace"] },
];

export default function Sermons() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Sermons" icon="play_circle" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">Sermons</h2>
          <p className="text-sm text-on-surface-variant">Catch up on every message</p>
        </section>

        <section>
          <SectionTitle title="Recent" />
          <div className="flex flex-col gap-4">
            {SERMONS.map((s) => (
              <NeoCard key={s.id} className="p-0 overflow-hidden">
                <div className="h-36 bg-surface-container neo-pressed relative flex items-center justify-center">
                  <div className="size-16 rounded-full bg-primary text-on-primary flex items-center justify-center neo-raised z-10">
                    <span className="material-symbols-outlined text-3xl">play_arrow</span>
                  </div>
                  <div className="absolute bottom-2 right-3 text-xs font-bold text-white bg-black/40 px-2 py-0.5 rounded-full">{s.duration}</div>
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-bold uppercase text-primary tracking-wide mb-1">{s.series}</p>
                  <h3 className="font-semibold text-on-surface text-base mb-1">{s.title}</h3>
                  <p className="text-xs text-on-surface-variant mb-2">{s.preacher} &middot; {s.date}</p>
                  <div className="flex flex-wrap gap-1">
                    {s.tags.map((t) => (
                      <span key={t} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant">{t}</span>
                    ))}
                  </div>
                </div>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
