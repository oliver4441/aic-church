"use client";
import { useState, useMemo } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SearchBar } from "@/components/ui/SearchBar";
import { useToast } from "@/components/ui/Toast";

const SERMONS = [
  { id: 1, title: "Walking in Faith", date: "Oct 13, 2024", preacher: "Pastor Eli Kibet", duration: "48 min", series: "Christian Living", tags: ["Faith", "Trust"], scripture: "Hebrews 11:1-12:3" },
  { id: 2, title: "The Power of Prayer", date: "Oct 6, 2024", preacher: "Pastor Eli Kibet", duration: "52 min", series: "Christian Living", tags: ["Prayer", "Faith"], scripture: "Philippians 4:6-7" },
  { id: 3, title: "Living by the Spirit", date: "Sep 29, 2024", preacher: "Pastor Eli Kibet", duration: "45 min", series: "Galatians", tags: ["Spirit", "Grace"], scripture: "Galatians 5:16-26" },
  { id: 4, title: "Freedom in Christ", date: "Sep 22, 2024", preacher: "Rev. Mary Wanjiku", duration: "50 min", series: "Galatians", tags: ["Freedom", "Grace"], scripture: "Galatians 5:1-15" },
  { id: 5, title: "The Good Shepherd", date: "Sep 15, 2024", preacher: "Pastor Eli Kibet", duration: "42 min", series: "John", tags: ["Shepherd", "Love"], scripture: "John 10:1-18" },
  { id: 6, title: "Counting the Cost", date: "Sep 8, 2024", preacher: "Rev. Mary Wanjiku", duration: "38 min", series: "Discipleship", tags: ["Discipleship", "Commitment"], scripture: "Luke 14:25-33" },
];

const SERIES = ["All", ...new Set(SERMONS.map((s) => s.series))];

export default function Sermons() {
  const [search, setSearch] = useState("");
  const [activeSeries, setActiveSeries] = useState("All");
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const toast = useToast();

  const filtered = useMemo(() => {
    return SERMONS.filter((s) => {
      const matchSeries = activeSeries === "All" || s.series === activeSeries;
      const matchSearch =
        !search ||
        s.title.toLowerCase().includes(search) ||
        s.preacher.toLowerCase().includes(search) ||
        s.tags.some((t) => t.toLowerCase().includes(search)) ||
        s.scripture.toLowerCase().includes(search);
      return matchSeries && matchSearch;
    });
  }, [activeSeries, search]);

  function togglePlay(id: number) {
    setPlayingId(playingId === id ? null : id);
    if (playingId !== id) {
      toast.info("Audio playback — demo mode");
    }
  }

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Sermons" icon="play_circle" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1">Sermons</h2>
          <p className="text-sm text-on-surface-variant">{SERMONS.length} messages available</p>
        </section>

        <SearchBar placeholder="Search sermons, preachers, topics..." onSearch={setSearch} />

        {/* Series filter */}
        <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
          {SERIES.map((s) => (
            <button
              key={s}
              onClick={() => setActiveSeries(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold neo-raised neo-interactive whitespace-nowrap ${
                activeSeries === s ? "bg-primary text-on-primary" : "bg-background text-on-surface"
              }`}
              type="button"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Sermon list */}
        <section>
          <SectionTitle title="Recent Sermons" />
          <div className="flex flex-col gap-4 stagger-children">
            {filtered.map((s) => (
              <NeoCard key={s.id} className="p-0 overflow-hidden">
                {/* Audio player area */}
                <div
                  className={`h-36 relative flex items-center justify-center cursor-pointer transition-colors ${
                    playingId === s.id ? "bg-primary/10" : "bg-surface-container neo-pressed"
                  }`}
                  onClick={() => togglePlay(s.id)}
                >
                  {playingId === s.id ? (
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="w-1 bg-primary rounded-full animate-pulse"
                          style={{ height: `${12 + i * 6}px`, animationDelay: `${i * 0.15}s` }}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="size-16 rounded-full bg-primary text-on-primary flex items-center justify-center neo-raised z-10">
                      <span className="material-symbols-outlined text-3xl">play_arrow</span>
                    </div>
                  )}
                  <div className="absolute bottom-2 right-3 text-xs font-bold text-white bg-black/40 px-2 py-0.5 rounded-full">
                    {s.duration}
                  </div>
                  {playingId === s.id && (
                    <div className="absolute bottom-2 left-3 text-xs font-bold text-primary bg-white/90 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                      Playing
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-bold uppercase text-primary tracking-wide mb-1">{s.series}</p>
                      <h3 className="font-semibold text-on-surface text-base mb-1">{s.title}</h3>
                      <p className="text-xs text-on-surface-variant mb-1">{s.preacher} &middot; {s.date}</p>
                      <p className="text-xs text-on-surface-variant italic">{s.scripture}</p>
                    </div>
                    <button
                      onClick={() => setExpandedId(expandedId === s.id ? null : s.id)}
                      className="size-8 rounded-full neo-raised neo-interactive flex items-center justify-center text-on-surface-variant shrink-0"
                      type="button"
                    >
                      <span className={`material-symbols-outlined text-lg transition-transform ${expandedId === s.id ? "rotate-180" : ""}`}>
                        expand_more
                      </span>
                    </button>
                  </div>

                  {/* Expanded details */}
                  {expandedId === s.id && (
                    <div className="mt-3 pt-3 border-t border-outline-variant animate-fade-in">
                      <div className="flex flex-wrap gap-1 mb-3">
                        {s.tags.map((t) => (
                          <span key={t} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => { toast.success("Notes saved!"); }}
                          className="flex-1 py-2 rounded-lg neo-raised neo-interactive text-xs font-semibold text-on-surface flex items-center justify-center gap-1"
                          type="button"
                        >
                          <span className="material-symbols-outlined text-sm">edit_note</span> Notes
                        </button>
                        <button
                          onClick={() => { navigator.clipboard.writeText(`${s.title} - ${s.scripture}`); toast.success("Copied!"); }}
                          className="flex-1 py-2 rounded-lg neo-raised neo-interactive text-xs font-semibold text-on-surface flex items-center justify-center gap-1"
                          type="button"
                        >
                          <span className="material-symbols-outlined text-sm">share</span> Share
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1 mt-2">
                    {s.tags.map((t) => (
                      <span key={t} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </NeoCard>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant/40">search_off</span>
              <p className="text-sm text-on-surface-variant mt-2">No sermons found</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}