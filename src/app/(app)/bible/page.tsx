"use client";
import { useState, useMemo } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SearchBar } from "@/components/ui/SearchBar";
import { useToast } from "@/components/ui/Toast";

const BOOKS = [
  { id: "gen", name: "Genesis", testament: "OT", chapters: 50 },
  { id: "exo", name: "Exodus", testament: "OT", chapters: 40 },
  { id: "lev", name: "Leviticus", testament: "OT", chapters: 27 },
  { id: "num", name: "Numbers", testament: "OT", chapters: 36 },
  { id: "deu", name: "Deuteronomy", testament: "OT", chapters: 34 },
  { id: "jos", name: "Joshua", testament: "OT", chapters: 24 },
  { id: "jud", name: "Judges", testament: "OT", chapters: 21 },
  { id: "rut", name: "Ruth", testament: "OT", chapters: 4 },
  { id: "1sa", name: "1 Samuel", testament: "OT", chapters: 31 },
  { id: "2sa", name: "2 Samuel", testament: "OT", chapters: 24 },
  { id: "1ki", name: "1 Kings", testament: "OT", chapters: 22 },
  { id: "2ki", name: "2 Kings", testament: "OT", chapters: 25 },
  { id: "psa", name: "Psalms", testament: "OT", chapters: 150 },
  { id: "pro", name: "Proverbs", testament: "OT", chapters: 31 },
  { id: "ecu", name: "Ecclesiastes", testament: "OT", chapters: 12 },
  { id: "isa", name: "Isaiah", testament: "OT", chapters: 66 },
  { id: "jer", name: "Jeremiah", testament: "OT", chapters: 52 },
  { id: "dan", name: "Daniel", testament: "OT", chapters: 12 },
  { id: "hos", name: "Hosea", testament: "OT", chapters: 14 },
  { id: "amo", name: "Amos", testament: "OT", chapters: 9 },
  { id: "mic", name: "Micah", testament: "OT", chapters: 7 },
  { id: "hab", name: "Habakkuk", testament: "OT", chapters: 3 },
  { id: "zep", name: "Zephaniah", testament: "OT", chapters: 3 },
  { id: "hag", name: "Haggai", testament: "OT", chapters: 2 },
  { id: "mal", name: "Malachi", testament: "OT", chapters: 4 },
  { id: "mat", name: "Matthew", testament: "NT", chapters: 28 },
  { id: "mar", name: "Mark", testament: "NT", chapters: 16 },
  { id: "luk", name: "Luke", testament: "NT", chapters: 24 },
  { id: "jhn", name: "John", testament: "NT", chapters: 21 },
  { id: "act", name: "Acts", testament: "NT", chapters: 28 },
  { id: "rom", name: "Romans", testament: "NT", chapters: 16 },
  { id: "1co", name: "1 Corinthians", testament: "NT", chapters: 16 },
  { id: "2co", name: "2 Corinthians", testament: "NT", chapters: 13 },
  { id: "gal", name: "Galatians", testament: "NT", chapters: 6 },
  { id: "eph", name: "Ephesians", testament: "NT", chapters: 6 },
  { id: "php", name: "Philippians", testament: "NT", chapters: 4 },
  { id: "col", name: "Colossians", testament: "NT", chapters: 4 },
  { id: "1th", name: "1 Thessalonians", testament: "NT", chapters: 5 },
  { id: "2th", name: "2 Thessalonians", testament: "NT", chapters: 3 },
  { id: "1ti", name: "1 Timothy", testament: "NT", chapters: 6 },
  { id: "2ti", name: "2 Timothy", testament: "NT", chapters: 4 },
  { id: "tit", name: "Titus", testament: "NT", chapters: 3 },
  { id: "heb", name: "Hebrews", testament: "NT", chapters: 13 },
  { id: "jam", name: "James", testament: "NT", chapters: 5 },
  { id: "1pe", name: "1 Peter", testament: "NT", chapters: 5 },
  { id: "2pe", name: "2 Peter", testament: "NT", chapters: 3 },
  { id: "1jn", name: "1 John", testament: "NT", chapters: 5 },
  { id: "rev", name: "Revelation", testament: "NT", chapters: 22 },
];

const POPULAR_VERSES = [
  { book: "John", chapter: 3, verse: 16, text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life." },
  { book: "Philippians", chapter: 4, verse: 13, text: "I can do all this through him who gives me strength." },
  { book: "Jeremiah", chapter: 29, verse: 11, text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future." },
  { book: "Romans", chapter: 8, verse: 28, text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose." },
  { book: "Proverbs", chapter: 3, verse: 5, text: "Trust in the Lord with all your heart and lean not on your own understanding." },
  { book: "Isaiah", chapter: 41, verse: 10, text: "So do not fear, for I am with you; do not be dismayed, for I am your God." },
  { book: "Psalm", chapter: 23, verse: 1, text: "The Lord is my shepherd, I lack nothing." },
  { book: "Romans", chapter: 12, verse: 2, text: "Do not conform to the pattern of this world, but be transformed by the renewing of your mind." },
  { book: "Hebrews", chapter: 11, verse: 1, text: "Now faith is confidence in what we hope for and assurance about what we do not see." },
  { book: "Matthew", chapter: 28, verse: 19, text: "Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit." },
];

type ViewMode = "books" | "reader";

export default function BiblePage() {
  const [view, setView] = useState<ViewMode>("books");
  const [searchQuery, setSearchQuery] = useState("");
  const [testament, setTestament] = useState<"ALL" | "OT" | "NT">("ALL");
  const [selectedBook, setSelectedBook] = useState(BOOKS[0]);
  const [chapter, setChapter] = useState(3);
  const [verse, setVerse] = useState(16);
  const toast = useToast();

  const filteredBooks = useMemo(() => {
    return BOOKS.filter((b) => {
      const matchTestament = testament === "ALL" || b.testament === testament;
      const matchSearch = !searchQuery || b.name.toLowerCase().includes(searchQuery);
      return matchTestament && matchSearch;
    });
  }, [testament, searchQuery]);

  const filteredVerses = useMemo(() => {
    if (!searchQuery) return POPULAR_VERSES;
    return POPULAR_VERSES.filter(
      (v) =>
        v.text.toLowerCase().includes(searchQuery) ||
        v.book.toLowerCase().includes(searchQuery)
    );
  }, [searchQuery]);

  function openBook(book: (typeof BOOKS)[0]) {
    setSelectedBook(book);
    setChapter(1);
    setVerse(1);
    setView("reader");
  }

  async function handleShare() {
    const ref = `${selectedBook.name} ${chapter}:${verse}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: ref, text: `"${POPULAR_VERSES[0].text}" — ${ref}` });
      } catch {}
    } else {
      await navigator.clipboard.writeText(`${ref}`);
      toast.success(`${ref} copied!`);
    }
  }

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader
        title={view === "reader" ? selectedBook.name : "Bible"}
        icon="menu_book"
        backHref={view === "reader" ? undefined : undefined}
        action={
          view === "reader" ? (
            <button onClick={() => setView("books")} className="neo-raised neo-interactive w-9 h-9 rounded-full flex items-center justify-center" type="button">
              <span className="material-symbols-outlined text-primary text-xl">library_books</span>
            </button>
          ) : undefined
        }
      />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        {view === "books" ? (
          <>
            <section>
              <h2 className="text-2xl font-semibold text-on-surface mb-1">Holy Bible</h2>
              <p className="text-sm text-on-surface-variant">{BOOKS.length} books available offline</p>
            </section>

            <SearchBar placeholder="Search books or verses..." onSearch={setSearchQuery} />

            {/* Testament filter */}
            <div className="flex gap-2">
              {(["ALL", "OT", "NT"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTestament(t)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold neo-raised neo-interactive ${
                    testament === t ? "bg-primary text-on-primary" : "bg-background text-on-surface"
                  }`}
                  type="button"
                >
                  {t === "ALL" ? "All" : t === "OT" ? "Old Testament" : "New Testament"}
                </button>
              ))}
            </div>

            {/* Books grid */}
            <section>
              <SectionTitle title="Books" icon="menu_book" />
              <div className="grid grid-cols-3 gap-2 stagger-children">
                {filteredBooks.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => openBook(b)}
                    className="p-3 rounded-xl neo-raised neo-interactive text-center"
                    type="button"
                  >
                    <p className="text-sm font-semibold text-on-surface truncate">{b.name}</p>
                    <p className="text-[10px] text-on-surface-variant mt-0.5">{b.chapters} chapters</p>
                  </button>
                ))}
              </div>
            </section>

            {/* Popular Verses */}
            {filteredVerses.length > 0 && (
              <section>
                <SectionTitle title={searchQuery ? "Search Results" : "Popular Verses"} icon="auto_stories" />
                <div className="flex flex-col gap-3 stagger-children">
                  {filteredVerses.map((v, i) => (
                    <NeoCard key={i} className="p-4 cursor-pointer" onClick={() => { openBook(BOOKS.find((b) => b.name === v.book) || BOOKS[0]); setChapter(v.chapter); setVerse(v.verse); }}>
                      <p className="text-xs font-semibold text-primary mb-1">{v.book} {v.chapter}:{v.verse}</p>
                      <p className="text-sm text-on-surface italic line-clamp-2">&ldquo;{v.text}&rdquo;</p>
                    </NeoCard>
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          <>
            {/* Reader view */}
            <NeoCard className="p-6">
              <div className="flex items-center justify-between mb-4">
                <button onClick={() => setChapter(Math.max(1, chapter - 1))} className="size-9 rounded-full neo-raised neo-interactive flex items-center justify-center" type="button">
                  <span className="material-symbols-outlined text-lg">chevron_left</span>
                </button>
                <div className="text-center">
                  <h3 className="text-lg font-bold text-on-surface">{selectedBook.name} {chapter}</h3>
                  <p className="text-xs text-on-surface-variant">Chapter {chapter} of {selectedBook.chapters}</p>
                </div>
                <button onClick={() => setChapter(Math.min(selectedBook.chapters, chapter + 1))} className="size-9 rounded-full neo-raised neo-interactive flex items-center justify-center" type="button">
                  <span className="material-symbols-outlined text-lg">chevron_right</span>
                </button>
              </div>

              {/* Chapter progress bar */}
              <div className="h-1.5 bg-surface-container rounded-full overflow-hidden mb-4">
                <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${(chapter / selectedBook.chapters) * 100}%` }} />
              </div>

              <p className="text-base leading-relaxed text-on-surface">
                <sup className="text-xs font-bold text-primary mr-1">{verse}</sup>
                {POPULAR_VERSES[0].text}
              </p>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-outline-variant">
                <button onClick={handleShare} className="text-xs text-on-surface-variant font-semibold flex items-center gap-1" type="button">
                  <span className="material-symbols-outlined text-sm">share</span> Share
                </button>
                <button onClick={() => toast.success("Bookmarked!")} className="text-xs text-on-surface-variant font-semibold flex items-center gap-1" type="button">
                  <span className="material-symbols-outlined text-sm">bookmark</span> Bookmark
                </button>
                <button onClick={() => toast.info("Audio coming soon")} className="text-xs text-on-surface-variant font-semibold flex items-center gap-1" type="button">
                  <span className="material-symbols-outlined text-sm">volume_up</span> Listen
                </button>
              </div>
            </NeoCard>

            {/* Chapter selector */}
            <section>
              <SectionTitle title={`Chapters (${selectedBook.chapters})`} />
              <div className="grid grid-cols-8 gap-2">
                {Array.from({ length: Math.min(selectedBook.chapters, 50) }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setChapter(i + 1)}
                    className={`size-10 rounded-lg text-xs font-semibold neo-interactive ${
                      chapter === i + 1 ? "bg-primary text-on-primary" : "neo-raised text-on-surface"
                    }`}
                    type="button"
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}