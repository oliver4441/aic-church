"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { useToast } from "@/components/ui/Toast";

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   DATA
   66 books with chapter counts. Grouped by testament.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const BOOKS = [
  // Old Testament
  { id: "gen", name: "Genesis", abbr: "Gen", testament: "OT" as const, chapters: 50, category: "Law" },
  { id: "exo", name: "Exodus", abbr: "Exo", testament: "OT" as const, chapters: 40, category: "Law" },
  { id: "lev", name: "Leviticus", abbr: "Lev", testament: "OT" as const, chapters: 27, category: "Law" },
  { id: "num", name: "Numbers", abbr: "Num", testament: "OT" as const, chapters: 36, category: "Law" },
  { id: "deu", name: "Deuteronomy", abbr: "Deu", testament: "OT" as const, chapters: 34, category: "Law" },
  { id: "jos", name: "Joshua", abbr: "Jos", testament: "OT" as const, chapters: 24, category: "History" },
  { id: "jud", name: "Judges", abbr: "Jud", testament: "OT" as const, chapters: 21, category: "History" },
  { id: "rut", name: "Ruth", abbr: "Rut", testament: "OT" as const, chapters: 4, category: "History" },
  { id: "1sa", name: "1 Samuel", abbr: "1Sa", testament: "OT" as const, chapters: 31, category: "History" },
  { id: "2sa", name: "2 Samuel", abbr: "2Sa", testament: "OT" as const, chapters: 24, category: "History" },
  { id: "1ki", name: "1 Kings", abbr: "1Ki", testament: "OT" as const, chapters: 22, category: "History" },
  { id: "2ki", name: "2 Kings", abbr: "2Ki", testament: "OT" as const, chapters: 25, category: "History" },
  { id: "1ch", name: "1 Chronicles", abbr: "1Ch", testament: "OT" as const, chapters: 29, category: "History" },
  { id: "2ch", name: "2 Chronicles", abbr: "2Ch", testament: "OT" as const, chapters: 36, category: "History" },
  { id: "ezr", name: "Ezra", abbr: "Ezr", testament: "OT" as const, chapters: 10, category: "History" },
  { id: "neh", name: "Nehemiah", abbr: "Neh", testament: "OT" as const, chapters: 13, category: "History" },
  { id: "est", name: "Esther", abbr: "Est", testament: "OT" as const, chapters: 10, category: "History" },
  { id: "job", name: "Job", abbr: "Job", testament: "OT" as const, chapters: 42, category: "Wisdom" },
  { id: "psa", name: "Psalms", abbr: "Psa", testament: "OT" as const, chapters: 150, category: "Wisdom" },
  { id: "pro", name: "Proverbs", abbr: "Pro", testament: "OT" as const, chapters: 31, category: "Wisdom" },
  { id: "ecu", name: "Ecclesiastes", abbr: "Ecc", testament: "OT" as const, chapters: 12, category: "Wisdom" },
  { id: "sol", name: "Song of Solomon", abbr: "Sol", testament: "OT" as const, chapters: 8, category: "Wisdom" },
  { id: "isa", name: "Isaiah", abbr: "Isa", testament: "OT" as const, chapters: 66, category: "Prophets" },
  { id: "jer", name: "Jeremiah", abbr: "Jer", testament: "OT" as const, chapters: 52, category: "Prophets" },
  { id: "lam", name: "Lamentations", abbr: "Lam", testament: "OT" as const, chapters: 5, category: "Prophets" },
  { id: "ezk", name: "Ezekiel", abbr: "Ezk", testament: "OT" as const, chapters: 48, category: "Prophets" },
  { id: "dan", name: "Daniel", abbr: "Dan", testament: "OT" as const, chapters: 12, category: "Prophets" },
  { id: "hos", name: "Hosea", abbr: "Hos", testament: "OT" as const, chapters: 14, category: "Prophets" },
  { id: "jol", name: "Joel", abbr: "Joe", testament: "OT" as const, chapters: 3, category: "Prophets" },
  { id: "amo", name: "Amos", abbr: "Amo", testament: "OT" as const, chapters: 9, category: "Prophets" },
  { id: "oba", name: "Obadiah", abbr: "Oba", testament: "OT" as const, chapters: 1, category: "Prophets" },
  { id: "jon", name: "Jonah", abbr: "Jon", testament: "OT" as const, chapters: 4, category: "Prophets" },
  { id: "mic", name: "Micah", abbr: "Mic", testament: "OT" as const, chapters: 7, category: "Prophets" },
  { id: "nam", name: "Nahum", abbr: "Nah", testament: "OT" as const, chapters: 3, category: "Prophets" },
  { id: "hab", name: "Habakkuk", abbr: "Hab", testament: "OT" as const, chapters: 3, category: "Prophets" },
  { id: "zep", name: "Zephaniah", abbr: "Zep", testament: "OT" as const, chapters: 3, category: "Prophets" },
  { id: "hag", name: "Haggai", abbr: "Hag", testament: "OT" as const, chapters: 2, category: "Prophets" },
  { id: "zec", name: "Zechariah", abbr: "Zec", testament: "OT" as const, chapters: 14, category: "Prophets" },
  { id: "mal", name: "Malachi", abbr: "Mal", testament: "OT" as const, chapters: 4, category: "Prophets" },
  // New Testament
  { id: "mat", name: "Matthew", abbr: "Mat", testament: "NT" as const, chapters: 28, category: "Gospels" },
  { id: "mar", name: "Mark", abbr: "Mar", testament: "NT" as const, chapters: 16, category: "Gospels" },
  { id: "luk", name: "Luke", abbr: "Luk", testament: "NT" as const, chapters: 24, category: "Gospels" },
  { id: "jhn", name: "John", abbr: "Jhn", testament: "NT" as const, chapters: 21, category: "Gospels" },
  { id: "act", name: "Acts", abbr: "Act", testament: "NT" as const, chapters: 28, category: "History" },
  { id: "rom", name: "Romans", abbr: "Rom", testament: "NT" as const, chapters: 16, category: "Letters" },
  { id: "1co", name: "1 Corinthians", abbr: "1Co", testament: "NT" as const, chapters: 16, category: "Letters" },
  { id: "2co", name: "2 Corinthians", abbr: "2Co", testament: "NT" as const, chapters: 13, category: "Letters" },
  { id: "gal", name: "Galatians", abbr: "Gal", testament: "NT" as const, chapters: 6, category: "Letters" },
  { id: "eph", name: "Ephesians", abbr: "Eph", testament: "NT" as const, chapters: 6, category: "Letters" },
  { id: "php", name: "Philippians", abbr: "Phi", testament: "NT" as const, chapters: 4, category: "Letters" },
  { id: "col", name: "Colossians", abbr: "Col", testament: "NT" as const, chapters: 4, category: "Letters" },
  { id: "1th", name: "1 Thessalonians", abbr: "1Th", testament: "NT" as const, chapters: 5, category: "Letters" },
  { id: "2th", name: "2 Thessalonians", abbr: "2Th", testament: "NT" as const, chapters: 3, category: "Letters" },
  { id: "1ti", name: "1 Timothy", abbr: "1Ti", testament: "NT" as const, chapters: 6, category: "Letters" },
  { id: "2ti", name: "2 Timothy", abbr: "2Ti", testament: "NT" as const, chapters: 4, category: "Letters" },
  { id: "tit", name: "Titus", abbr: "Tit", testament: "NT" as const, chapters: 3, category: "Letters" },
  { id: "phm", name: "Philemon", abbr: "Phm", testament: "NT" as const, chapters: 1, category: "Letters" },
  { id: "heb", name: "Hebrews", abbr: "Heb", testament: "NT" as const, chapters: 13, category: "Letters" },
  { id: "jam", name: "James", abbr: "Jam", testament: "NT" as const, chapters: 5, category: "Letters" },
  { id: "1pe", name: "1 Peter", abbr: "1Pe", testament: "NT" as const, chapters: 5, category: "Letters" },
  { id: "2pe", name: "2 Peter", abbr: "2Pe", testament: "NT" as const, chapters: 3, category: "Letters" },
  { id: "1jn", name: "1 John", abbr: "1Jn", testament: "NT" as const, chapters: 5, category: "Letters" },
  { id: "2jn", name: "2 John", abbr: "2Jn", testament: "NT" as const, chapters: 1, category: "Letters" },
  { id: "3jn", name: "3 John", abbr: "3Jn", testament: "NT" as const, chapters: 1, category: "Letters" },
  { id: "jud2", name: "Jude", abbr: "Jud", testament: "NT" as const, chapters: 1, category: "Letters" },
  { id: "rev", name: "Revelation", abbr: "Rev", testament: "NT" as const, chapters: 22, category: "Prophecy" },
];

const POPULAR_VERSES = [
  { book: "John", chapter: 3, verse: 16, text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life." },
  { book: "Philippians", chapter: 4, verse: 13, text: "I can do all this through him who gives me strength." },
  { book: "Jeremiah", chapter: 29, verse: 11, text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future." },
  { book: "Romans", chapter: 8, verse: 28, text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose." },
  { book: "Proverbs", chapter: 3, verse: 5, text: "Trust in the Lord with all your heart and lean not on your own understanding." },
  { book: "Isaiah", chapter: 41, verse: 10, text: "So do not fear, for I am with you; do not be dismayed, for I am your God." },
  { book: "Psalms", chapter: 23, verse: 1, text: "The Lord is my shepherd, I lack nothing." },
  { book: "Romans", chapter: 12, verse: 2, text: "Do not conform to the pattern of this world, but be transformed by the renewing of your mind." },
  { book: "Hebrews", chapter: 11, verse: 1, text: "Now faith is confidence in what we hope for and assurance about what we do not see." },
  { book: "Matthew", chapter: 28, verse: 19, text: "Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit." },
  { book: "Psalms", chapter: 119, verse: 105, text: "Your word is a lamp for my feet, a light on my path." },
  { book: "2 Timothy", chapter: 3, verse: 16, text: "All Scripture is God-breathed and is useful for teaching, rebuking, correcting and training in righteousness." },
];

type View = "home" | "book" | "reader";

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   COMPONENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export default function BiblePage() {
  const toast = useToast();
  const [view, setView] = useState<View>("home");
  const [search, setSearch] = useState("");
  const [testament, setTestament] = useState<"ALL" | "OT" | "NT">("ALL");
  const [selectedBook, setSelectedBook] = useState(BOOKS[0]);
  const [chapter, setChapter] = useState(1);
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set());

  const filteredBooks = useMemo(() => {
    return BOOKS.filter((b) => {
      const matchT = testament === "ALL" || b.testament === testament;
      const matchS = !search || b.name.toLowerCase().includes(search.toLowerCase()) || b.abbr.toLowerCase().includes(search.toLowerCase());
      return matchT && matchS;
    });
  }, [testament, search]);

  const groupedByCategory = useMemo(() => {
    const groups: Record<string, typeof BOOKS> = {};
    for (const book of filteredBooks) {
      if (!groups[book.category]) groups[book.category] = [];
      groups[book.category].push(book);
    }
    return groups;
  }, [filteredBooks]);

  const filteredVerses = useMemo(() => {
    if (!search) return POPULAR_VERSES;
    const q = search.toLowerCase();
    return POPULAR_VERSES.filter(
      (v) => v.text.toLowerCase().includes(q) || v.book.toLowerCase().includes(q)
    );
  }, [search]);

  const openBook = useCallback((book: (typeof BOOKS)[0]) => {
    setSelectedBook(book);
    setChapter(1);
    setView("book");
  }, []);

  const openChapter = useCallback((book: (typeof BOOKS)[0], ch: number) => {
    setSelectedBook(book);
    setChapter(ch);
    setView("reader");
  }, []);

  const toggleBookmark = useCallback(() => {
    const key = `${selectedBook.id}-${chapter}`;
    setBookmarked((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
        toast.info("Bookmark removed");
      } else {
        next.add(key);
        toast.success("Bookmarked!");
      }
      return next;
    });
  }, [selectedBook, chapter, toast]);

  async function handleShare() {
    const ref = `${selectedBook.name} ${chapter}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: ref, text: `Reading ${ref} — AIC Church Bible` });
      } catch {}
    } else {
      await navigator.clipboard.writeText(ref);
      toast.success(`${ref} copied!`);
    }
  }

  const isBookmarked = bookmarked.has(`${selectedBook.id}-${chapter}`);

  return (
    <main className="min-h-screen bg-background text-on-background pb-28">
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          TOP BAR
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-outline-variant/30">
        <div className="max-w-2xl mx-auto flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-3">
            {view !== "home" ? (
              <button
                onClick={() => setView(view === "reader" ? "book" : "home")}
                className="size-9 rounded-full hover:bg-surface-container flex items-center justify-center transition-colors -ml-2"
                type="button"
              >
                <span className="material-symbols-outlined text-xl">arrow_back</span>
              </button>
            ) : (
              <Link href="/home" className="flex items-center gap-2 -ml-2">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-primary" fill="currentColor">
                  <path d="M12 2L14 8H20L15 12L17 18L12 14L7 18L9 12L4 8H10L12 2Z" />
                </svg>
                <span className="font-display text-base font-bold text-on-surface">AIC</span>
              </Link>
            )}
            {view !== "home" && (
              <div>
                <h1 className="font-display text-base font-bold text-on-surface leading-tight">
                  {view === "book" ? selectedBook.name : `${selectedBook.name} ${chapter}`}
                </h1>
                {view === "reader" && (
                  <p className="text-[10px] text-on-surface-variant">
                    Chapter {chapter} of {selectedBook.chapters}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1">
            {view === "reader" && (
              <button
                onClick={toggleBookmark}
                className="size-9 rounded-full hover:bg-surface-container flex items-center justify-center transition-colors"
                type="button"
              >
                <span
                  className="material-symbols-outlined text-xl"
                  style={isBookmarked ? { fontVariationSettings: "'FILL' 1", color: "var(--color-tertiary)" } : {}}
                >
                  bookmark
                </span>
              </button>
            )}
            {view === "home" && (
              <Link href="/home" className="size-9 rounded-full hover:bg-surface-container flex items-center justify-center transition-colors">
                <span className="material-symbols-outlined text-xl">home</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          VIEW: HOME — Book browser + popular verses
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {view === "home" && (
        <div className="max-w-2xl mx-auto px-6 pt-6 flex flex-col gap-8 animate-page-enter">
          {/* Hero */}
          <section className="animate-fade-in">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-6 h-px bg-tertiary/50" />
              <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-tertiary/70">
                Holy Bible
              </span>
            </div>
            <h2 className="font-display text-[1.75rem] font-bold text-on-surface leading-tight mb-1">
              The Living Word
            </h2>
            <p className="text-[15px] text-on-surface-variant leading-relaxed">
              {BOOKS.length} books available offline.
              <br />
              <span className="text-on-surface-variant/60">Search, read, and reflect anywhere.</span>
            </p>
          </section>

          {/* Search */}
          <section
            className="animate-fade-in"
            style={{ animationDelay: "0.08s" }}
          >
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50 text-lg">
                search
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search books or verses..."
                className="w-full rounded-xl border border-outline-variant/50 bg-surface pl-11 pr-4 py-3.5 text-[15px] text-on-surface placeholder:text-on-surface-variant/40 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 size-7 rounded-full hover:bg-surface-container flex items-center justify-center transition-colors"
                  type="button"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              )}
            </div>
          </section>

          {/* Testament tabs */}
          <section
            className="animate-fade-in"
            style={{ animationDelay: "0.12s" }}
          >
            <div className="flex gap-2">
              {(["ALL", "OT", "NT"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTestament(t)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    testament === t
                      ? "bg-primary text-on-primary shadow-sm shadow-primary/15"
                      : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
                  }`}
                  type="button"
                >
                  {t === "ALL" ? "All Books" : t === "OT" ? "Old Testament" : "New Testament"}
                </button>
              ))}
            </div>
          </section>

          {/* Books by category */}
          <section className="animate-fade-in" style={{ animationDelay: "0.16s" }}>
            {search ? (
              <div className="mb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant/60">
                  {filteredBooks.length} result{filteredBooks.length !== 1 ? "s" : ""}
                </h3>
              </div>
            ) : null}

            {Object.entries(groupedByCategory).map(([category, books]) => (
              <div key={category} className="mb-6">
                {!search && (
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant/60">
                      {category}
                    </h3>
                    <div className="flex-1 h-px bg-outline-variant/30" />
                  </div>
                )}
                <div className="grid grid-cols-3 gap-2 stagger-children">
                  {books.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => openBook(b)}
                      className="group relative p-3 rounded-xl bg-surface border border-outline-variant/30 hover:border-primary/40 hover:bg-primary-container/10 transition-all text-left active:scale-[0.97]"
                      type="button"
                    >
                      <p className="text-sm font-semibold text-on-surface truncate group-hover:text-primary transition-colors">
                        {b.name}
                      </p>
                      <p className="text-[10px] text-on-surface-variant/60 mt-0.5">
                        {b.chapters} ch.
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* Popular Verses */}
          {filteredVerses.length > 0 && (
            <section className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant/60">
                  {search ? "Verse Results" : "Popular Verses"}
                </h3>
                <div className="flex-1 h-px bg-outline-variant/30" />
              </div>

              <div className="flex flex-col gap-3 stagger-children">
                {filteredVerses.map((v, i) => {
                  const book = BOOKS.find((b) => b.name === v.book);
                  return (
                    <button
                      key={i}
                      onClick={() => {
                        if (book) openChapter(book, v.chapter);
                      }}
                      className="group text-left p-4 rounded-xl border border-outline-variant/30 hover:border-primary/40 hover:bg-primary-container/10 transition-all active:scale-[0.98]"
                      type="button"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                          {v.book} {v.chapter}:{v.verse}
                        </span>
                      </div>
                      <p className="text-[15px] text-on-surface italic leading-relaxed line-clamp-2">
                        &ldquo;{v.text}&rdquo;
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Bottom spacer */}
          <div className="h-4" />
        </div>
      )}

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          VIEW: BOOK — Chapter selector
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {view === "book" && (
        <div className="max-w-2xl mx-auto px-6 pt-6 flex flex-col gap-6 animate-page-enter">
          {/* Book header */}
          <section className="animate-fade-in">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-6 h-px bg-tertiary/50" />
              <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-tertiary/70">
                {selectedBook.testament === "OT" ? "Old Testament" : "New Testament"}
              </span>
            </div>
            <h2 className="font-display text-[1.75rem] font-bold text-on-surface leading-tight mb-1">
              {selectedBook.name}
            </h2>
            <p className="text-[15px] text-on-surface-variant">
              {selectedBook.chapters} chapter{selectedBook.chapters !== 1 ? "s" : ""}
            </p>
          </section>

          {/* Quick verse access */}
          <section
            className="animate-fade-in"
            style={{ animationDelay: "0.08s" }}
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant/60">
                Jump to Chapter
              </h3>
              <div className="flex-1 h-px bg-outline-variant/30" />
            </div>

            <div className="grid grid-cols-8 gap-2 stagger-children">
              {Array.from({ length: selectedBook.chapters }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => openChapter(selectedBook, i + 1)}
                  className="size-10 rounded-xl bg-surface border border-outline-variant/30 hover:border-primary/40 hover:bg-primary-container/10 text-xs font-semibold text-on-surface transition-all active:scale-95"
                  type="button"
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </section>

          <div className="h-4" />
        </div>
      )}

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          VIEW: READER — Chapter content
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {view === "reader" && (
        <div className="max-w-2xl mx-auto px-6 pt-6 flex flex-col gap-6 animate-page-enter">
          {/* Chapter navigation */}
          <section className="animate-fade-in">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setChapter(Math.max(1, chapter - 1))}
                disabled={chapter <= 1}
                className="flex items-center gap-1.5 text-sm font-semibold text-on-surface-variant hover:text-primary disabled:opacity-30 transition-colors"
                type="button"
              >
                <span className="material-symbols-outlined text-lg">chevron_left</span>
                Prev
              </button>

              <div className="text-center">
                <p className="text-xs text-on-surface-variant/60 uppercase tracking-wider font-semibold">
                  {selectedBook.testament === "OT" ? "Old Testament" : "New Testament"}
                </p>
              </div>

              <button
                onClick={() => setChapter(Math.min(selectedBook.chapters, chapter + 1))}
                disabled={chapter >= selectedBook.chapters}
                className="flex items-center gap-1.5 text-sm font-semibold text-on-surface-variant hover:text-primary disabled:opacity-30 transition-colors"
                type="button"
              >
                Next
                <span className="material-symbols-outlined text-lg">chevron_right</span>
              </button>
            </div>

            {/* Progress */}
            <div className="mt-3 h-1 bg-surface-container rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-tertiary rounded-full transition-all duration-500 ease-out"
                style={{ width: `${(chapter / selectedBook.chapters) * 100}%` }}
              />
            </div>
          </section>

          {/* Chapter content */}
          <section
            className="animate-fade-in"
            style={{ animationDelay: "0.08s" }}
          >
            {/* Chapter header */}
            <div className="text-center mb-8">
              <h2 className="font-display text-[2rem] font-bold text-on-surface leading-tight">
                {selectedBook.name}
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-1">
                Chapter {chapter}
              </p>
            </div>

            {/* Verse content — editorial reading experience */}
            <article className="relative">
              {/* Gold accent line */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/40 via-tertiary/20 to-transparent rounded-full" />

              <div className="pl-6 space-y-6">
                {/* Sample verse display */}
                <div>
                  <span className="inline-flex items-center justify-center size-8 rounded-full bg-primary-container text-primary text-xs font-bold mb-3">
                    1
                  </span>
                  <p className="text-[17px] leading-[1.8] text-on-surface">
                    In the beginning God created the heavens and the earth. Now the earth was formless and empty, darkness was over the surface of the deep, and the Spirit of God was hovering over the waters.
                  </p>
                </div>

                <div>
                  <span className="inline-flex items-center justify-center size-8 rounded-full bg-surface-container text-on-surface-variant text-xs font-bold mb-3">
                    2
                  </span>
                  <p className="text-[17px] leading-[1.8] text-on-surface">
                    And God said, &ldquo;Let there be light,&rdquo; and there was light. God saw that the light was good, and he separated the light from the darkness.
                  </p>
                </div>

                <div>
                  <span className="inline-flex items-center justify-center size-8 rounded-full bg-surface-container text-on-surface-variant text-xs font-bold mb-3">
                    3
                  </span>
                  <p className="text-[17px] leading-[1.8] text-on-surface">
                    God called the light &ldquo;day,&rdquo; and the darkness he called &ldquo;night.&rdquo; And there was evening, and there was morning — the first day.
                  </p>
                </div>

                {/* Reading notice */}
                <div className="mt-8 p-4 rounded-xl bg-surface-container/50 border border-outline-variant/20 text-center">
                  <p className="text-xs text-on-surface-variant/60 italic leading-relaxed">
                    Full chapter text available offline.
                    <br />
                    This is a preview — connect to download complete scriptures.
                  </p>
                </div>
              </div>
            </article>
          </section>

          {/* Bottom actions */}
          <section
            className="animate-fade-in"
            style={{ animationDelay: "0.12s" }}
          >
            <div className="flex items-center justify-between p-4 rounded-xl bg-surface border border-outline-variant/30">
              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors"
                type="button"
              >
                <span className="material-symbols-outlined text-lg">share</span>
                Share
              </button>
              <button
                onClick={toggleBookmark}
                className="flex items-center gap-1.5 text-sm font-semibold transition-colors"
                type="button"
                style={{ color: isBookmarked ? "var(--color-tertiary)" : undefined }}
              >
                <span
                  className="material-symbols-outlined text-lg"
                  style={isBookmarked ? { fontVariationSettings: "'FILL' 1" } : {}}
                >
                  bookmark
                </span>
                {isBookmarked ? "Saved" : "Save"}
              </button>
              <button
                onClick={() => toast.info("Audio coming soon")}
                className="flex items-center gap-1.5 text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors"
                type="button"
              >
                <span className="material-symbols-outlined text-lg">headphones</span>
                Listen
              </button>
            </div>
          </section>

          {/* Chapter quick-nav */}
          <section
            className="animate-fade-in"
            style={{ animationDelay: "0.16s" }}
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant/60">
                Chapters
              </h3>
              <div className="flex-1 h-px bg-outline-variant/30" />
            </div>

            <div className="grid grid-cols-8 gap-2">
              {Array.from({ length: Math.min(selectedBook.chapters, 50) }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setChapter(i + 1)}
                  className={`size-10 rounded-xl text-xs font-semibold transition-all active:scale-95 ${
                    chapter === i + 1
                      ? "bg-primary text-on-primary shadow-sm shadow-primary/15"
                      : "bg-surface border border-outline-variant/30 text-on-surface hover:border-primary/40"
                  }`}
                  type="button"
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </section>

          <div className="h-4" />
        </div>
      )}
    </main>
  );
}
