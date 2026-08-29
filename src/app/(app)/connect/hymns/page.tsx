"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

const HYMNS = [
  { id: 1, title: "Great Is Thy Faithfulness", number: 1, tags: ["Providence", "Trust"] },
  { id: 2, title: "Amazing Grace", number: 2, tags: ["Grace", "Salvation"] },
  { id: 3, title: "Holy, Holy, Holy", number: 3, tags: ["Trinity", "Worship"] },
  { id: 4, title: "Rock of Ages", number: 4, tags: ["Salvation", "Grace"] },
  { id: 5, title: "Be Thou My Vision", number: 5, tags: ["Devotion", "Trust"] },
  { id: 6, title: "How Great Thou Art", number: 6, tags: ["Creation", "Praise"] },
  { id: 7, title: "It Is Well With My Soul", number: 7, tags: ["Peace", "Trust"] },
  { id: 8, title: "Crown Him with Many Crowns", number: 8, tags: ["Christ", "Kingship"] },
];

export default function HymnBook() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Hymn Book" icon="music_note" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">AIC Hymn Book</h2>
          <p className="text-sm text-on-surface-variant">{HYMNS.length} hymns available</p>
        </section>

        <section>
          <SectionTitle title="Hymns" />
          <div className="flex flex-col gap-2 stagger-children">
            {HYMNS.map((h) => (
              <NeoCard key={h.id} className="p-4 flex items-center gap-4">
                <div className="size-12 rounded-xl neo-pressed flex items-center justify-center text-primary shrink-0">
                  <span className="text-lg font-bold">{h.number}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-on-surface text-sm">{h.title}</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {h.tags.map((t) => (
                      <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button className="size-8 h-8 rounded-full neo-raised neo-interactive flex items-center justify-center text-on-surface-variant" type="button">
                    <span className="material-symbols-outlined text-base">play_arrow</span>
                  </button>
                  <button className="size-8 h-8 rounded-full neo-raised neo-interactive flex items-center justify-center text-on-surface-variant" type="button">
                    <span className="material-symbols-outlined text-base">share</span>
                  </button>
                </div>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
