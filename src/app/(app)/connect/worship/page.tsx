"use client";
import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

const SONGS = [
  { id: 1, title: "How Great Thou Art", artist: "AIC Worship Team", duration: "4:32" },
  { id: 2, title: "Amazing Grace (My Chains Are Gone)", artist: "AIC Worship Team", duration: "5:14" },
  { id: 3, title: "Holy Spirit You Are Welcome", artist: "AIC Worship Team", duration: "6:02" },
  { id: 4, title: "Great Are You Lord", artist: "AIC Worship Team", duration: "5:48" },
  { id: 5, title: "Way Maker", artist: "AIC Worship Team", duration: "5:30" },
  { id: 6, title: "Jireh", artist: "AIC Worship Team", duration: "6:18" },
];

export default function Worship() {
  const [playing, setPlaying] = useState(false);
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Worship" icon="auto_awesome" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">Worship</h2>
          <p className="text-sm text-on-surface-variant">Songs of praise and worship</p>
        </section>

        <NeoCard className="p-6 bg-primary text-on-primary neo-raised">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs uppercase tracking-wider opacity-80">Now Playing</p>
            <span className="material-symbols-outlined text-xl">headphones</span>
          </div>
          <p className="text-xl font-bold mb-1">{SONGS[0].title}</p>
          <p className="text-sm opacity-80">{SONGS[0].artist}</p>
          <div className="mt-4">
            <div className="h-1 bg-white/30 rounded-full overflow-hidden neo-pressed">
              <div className="h-full bg-white rounded-full w-1/3" />
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs opacity-80">1:28</span>
              <span className="text-xs opacity-80">4:32</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-6 mt-4">
            <button className="neo-interactive rounded-full w-10 h-10 flex items-center justify-center opacity-80" type="button" onClick={() => {}}>
              <span className="material-symbols-outlined text-2xl">skip_previous</span>
            </button>
            <button className="neo-interactive rounded-full w-14 h-14 bg-white/20 flex items-center justify-center" type="button" onClick={() => setPlaying(!playing)}>
              <span className="material-symbols-outlined text-3xl">{playing ? "pause" : "play_arrow"}</span>
            </button>
            <button className="neo-interactive rounded-full w-10 h-10 flex items-center justify-center opacity-80" type="button" onClick={() => {}}>
              <span className="material-symbols-outlined text-2xl">skip_next</span>
            </button>
          </div>
        </NeoCard>

        <section>
          <SectionTitle title="All Songs" />
          <div className="flex flex-col gap-2 stagger-children">
            {SONGS.map((s) => (
              <NeoCard key={s.id} className="p-4 flex items-center gap-3">
                <button className="size-10 rounded-full neo-raised neo-interactive flex items-center justify-center text-primary" type="button">
                  <span className="material-symbols-outlined text-xl">play_arrow</span>
                </button>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-on-surface text-sm">{s.title}</p>
                  <p className="text-xs text-on-surface-variant">{s.artist}</p>
                </div>
                <span className="text-xs text-on-surface-variant">{s.duration}</span>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
