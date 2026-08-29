"use client";
import { useState, useEffect, useMemo } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SearchBar } from "@/components/ui/SearchBar";
import { useToast } from "@/components/ui/Toast";
import { db, type Announcement as DBAnnouncement } from "@/lib/db";

interface Announcement {
  id: string;
  title: string;
  body: string;
  author: string;
  tag: string;
  pinned: number;
  created_at: string;
}

const PLACEHOLDER: Announcement[] = [
  { id: "1", title: "Thanksgiving Service", body: "Join us for our annual Thanksgiving celebration. Special offering will be received.", author: "Pastor Eli", tag: "Service", pinned: 1, created_at: new Date().toISOString() },
  { id: "2", title: "Youth Retreat Registration", body: "Naivasha retreat, Nov 22-24. Register by Oct 31. KES 3,500 per person.", author: "Youth Leaders", tag: "Event", pinned: 0, created_at: new Date(Date.now() - 86400000).toISOString() },
  { id: "3", title: "Choir Practice Schedule", body: "Thursday 5-7 PM and Saturday 9-11 AM. All are welcome.", author: "Choir Master", tag: "Ministry", pinned: 0, created_at: new Date(Date.now() - 172800000).toISOString() },
];

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(diff / 86400000);
  if (h < 1) return "Just now";
  if (h < 24) return `${h}h ago`;
  if (d < 7) return `${d}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

export default function Announcements() {
  const [items, setItems] = useState<Announcement[]>(PLACEHOLDER);
  const [isOffline, setIsOffline] = useState(false);
  const [search, setSearch] = useState("");
  const toast = useToast();

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const cached = await db.announcements.toArray();
        if (cached.length && !cancelled) {
          setItems(cached.map((a) => ({ ...a, pinned: typeof a.pinned === "number" ? a.pinned : 0 })));
        }
      } catch {}
      try {
        const res = await fetch("/api/announcements");
        if (res.ok) {
          const data = (await res.json()) as { announcements?: Announcement[] };
          if (data.announcements?.length && !cancelled) {
            setItems(data.announcements);
            await db.announcements.clear();
            const records: DBAnnouncement[] = data.announcements.map((a) => ({
              id: a.id, title: a.title, body: a.body, author: a.author, tag: a.tag,
              pinned: a.pinned, created_at: a.created_at, updatedAt: new Date().toISOString(), synced: true,
            }));
            await db.announcements.bulkAdd(records);
          }
        }
      } catch { setIsOffline(true); }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const filtered = useMemo(() => {
    return items.filter((a) => {
      if (!search) return true;
      return (
        a.title.toLowerCase().includes(search) ||
        a.body.toLowerCase().includes(search) ||
        a.tag.toLowerCase().includes(search) ||
        a.author.toLowerCase().includes(search)
      );
    });
  }, [items, search]);

  async function handleShare(a: Announcement) {
    if (navigator.share) {
      try { await navigator.share({ title: a.title, text: `${a.title}\n\n${a.body}\n\n— ${a.author}` }); } catch {}
    } else {
      await navigator.clipboard.writeText(`${a.title}\n\n${a.body}`);
      toast.success("Copied to clipboard!");
    }
  }

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader
        title="Announcements"
        icon="campaign"
        action={
          <button onClick={() => toast.info("Create announcement — coming soon")} className="neo-raised neo-interactive w-9 h-9 rounded-full flex items-center justify-center" type="button">
            <span className="material-symbols-outlined text-primary text-xl">add</span>
          </button>
        }
      />
      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-4 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1">Announcements</h2>
          <p className="text-sm text-on-surface-variant">{items.length} announcements</p>
        </section>
        <SearchBar placeholder="Search announcements..." onSearch={setSearch} />
        {isOffline && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-tertiary-container text-on-tertiary-container text-xs font-semibold">
            <span className="material-symbols-outlined text-sm">wifi_off</span>
            Showing cached content
          </div>
        )}
        <div className="flex flex-col gap-3 stagger-children">
          {filtered.map((a) => (
            <NeoCard key={a.id} className={`p-5 ${a.pinned ? "border-l-4 border-primary" : ""}`}>
              {a.pinned ? (
                <div className="flex items-center gap-1 text-primary text-xs font-semibold mb-2">
                  <span className="material-symbols-outlined text-sm">push_pin</span> Pinned
                </div>
              ) : null}
              <div className="flex items-start gap-2 mb-2">
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container">{a.tag}</span>
                <span className="text-[11px] text-on-surface-variant">{timeAgo(a.created_at)}</span>
              </div>
              <h3 className="font-semibold text-on-surface text-base mb-2">{a.title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{a.body}</p>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-outline-variant">
                <span className="text-xs text-on-surface-variant">By {a.author}</span>
                <button onClick={() => handleShare(a)} className="neo-raised neo-interactive w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant" type="button">
                  <span className="material-symbols-outlined text-sm">share</span>
                </button>
              </div>
            </NeoCard>
          ))}
        </div>
        {!isOffline && filtered.length === 0 && search && (
          <div className="text-center py-12">
            <span className="material-symbols-outlined text-4xl text-on-surface-variant/40">search_off</span>
            <p className="text-sm text-on-surface-variant mt-2">No announcements found</p>
          </div>
        )}
      </div>
    </main>
  );
}