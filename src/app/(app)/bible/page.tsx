"use client";
import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

const BOOKS = [
  { id: "gen", name: "Genesis", testament: "OT", chapters: 50 },
  { id: "exo", name: "Exodus", testament: "OT", chapters: 40 },
  { id: "psa", name: "Psalms", testament: "OT", chapters: 150 },
  { id: "pro", name: "Proverbs", testament: "OT", chapters: 31 },
  { id: "mat", name: "Matthew", testament: "NT", chapters: 28 },
  { id: "jhn", name: "John", testament: "NT", chapters: 21 },
  { id: "rom", name: "Romans", testament: "NT", chapters: 16 },
];

const VERSES = [
  { book: "John", chapter: 3, verse: 16, text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life." },
  { book: "Philippians", chapter: 4, verse: 13, text: "I can do all this through him who gives me strength." },
  { book: "Jeremiah", chapter: 29, verse: 11, text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future." },
  { book: "Romans", chapter: 8, verse: 28, text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose." },
];

export default function BiblePage() {
  const [book, setBook] = useState("John");
  const [chapter, setChapter] = useState(3);
  const verse = VERSES.find((v) => v.book === book && v.chapter === chapter) || VERSES[0];

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Bible" icon="menu_book" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">Holy Bible</h2>
          <p className="text-sm text-on-surface-variant">Read, search, and study Scripture</p>
        </section>

        <section>
          <SectionTitle title="Quick Access" icon="bookmark" />
          <div className="flex flex-wrap gap-2">
            {BOOKS.map((b) => (
              <button
                key={b.id}
                onClick={() => setBook(b.name)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold neo-raised neo-interactive ${
                  book === b.name ? "bg-primary text-on-primary" : "bg-background text-on-surface"
                }`}
                type="button"
              >
                {b.name}
              </button>
            ))}
          </div>
        </section>

        <NeoCard className="p-6">
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => setChapter(Math.max(1, chapter - 1))} className="size-9 rounded-full neo-raised neo-interactive flex items-center justify-center" type="button">
              <span className="material-symbols-outlined text-lg">chevron_left</span>
            </button>
            <h3 className="text-lg font-bold text-on-surface">{book} {chapter}</h3>
            <button onClick={() => setChapter(chapter + 1)} className="size-9 rounded-full neo-raised neo-interactive flex items-center justify-center" type="button">
              <span className="material-symbols-outlined text-lg">chevron_right</span>
            </button>
          </div>
          <p className="text-base leading-relaxed text-on-surface">
            <sup className="text-xs font-bold text-primary mr-1">{verse.verse}</sup>
            {verse.text}
          </p>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-outline-variant">
            <button className="text-xs text-on-surface-variant font-semibold flex items-center gap-1" type="button">
              <span className="material-symbols-outlined text-sm">share</span>
              Share
            </button>
            <button className="text-xs text-on-surface-variant font-semibold flex items-center gap-1" type="button">
              <span className="material-symbols-outlined text-sm">bookmark</span>
              Bookmark
            </button>
            <button className="text-xs text-on-surface-variant font-semibold flex items-center gap-1" type="button">
              <span className="material-symbols-outlined text-sm">volume_up</span>
              Listen
            </button>
          </div>
        </NeoCard>

        <section>
          <SectionTitle title="Daily Verses" icon="auto_stories" />
          <div className="flex flex-col gap-3">
            {VERSES.map((v, i) => (
              <NeoCard
                key={i}
                onClick={() => { setBook(v.book); setChapter(v.chapter); }}
                className="p-4 cursor-pointer"
              >
                <p className="text-xs font-semibold text-primary mb-1">{v.book} {v.chapter}:{v.verse}</p>
                <p className="text-sm text-on-surface italic line-clamp-2">&ldquo;{v.text}&rdquo;</p>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
