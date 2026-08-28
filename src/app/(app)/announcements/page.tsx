"use client";
import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

const INITIAL = [
  { id: 1, title: "Thanksgiving Service", body: "Join us for our annual Thanksgiving celebration. Special offering will be received.", author: "Pastor Eli", date: "2h ago", tag: "Service", pinned: true },
  { id: 2, title: "Youth Retreat Registration", body: "Naivasha retreat, Nov 22-24. Register by Oct 31. KES 3,500 per person.", author: "Youth Leaders", date: "1d ago", tag: "Event", pinned: false },
  { id: 3, title: "Choir Practice Schedule", body: "Thursday 5-7 PM and Saturday 9-11 AM. All are welcome.", author: "Choir Master", date: "2d ago", tag: "Ministry", pinned: false },
];

export default function Announcements() {
  const [announcements, setAnnouncements] = useState(INITIAL);

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader
        title="Announcements"
        icon="campaign"
        action={
          <button className="neo-raised neo-interactive w-9 h-9 rounded-full flex items-center justify-center" type="button">
            <span className="material-symbols-outlined text-primary text-xl">add</span>
          </button>
        }
      />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-4">
        {announcements.map((a) => (
          <NeoCard key={a.id} className={`p-5 ${a.pinned ? "border-l-4 border-primary" : ""}`}>
            {a.pinned && (
              <div className="flex items-center gap-1 text-primary text-xs font-semibold mb-2">
                <span className="material-symbols-outlined text-sm">push_pin</span>
                Pinned
              </div>
            )}
            <div className="flex items-start gap-2 mb-2">
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container">{a.tag}</span>
              <span className="text-[11px] text-on-surface-variant">{a.date}</span>
            </div>
            <h3 className="font-semibold text-on-surface text-base mb-2">{a.title}</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">{a.body}</p>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-outline-variant">
              <span className="text-xs text-on-surface-variant">By {a.author}</span>
              <div className="flex items-center gap-2">
                <button className="neo-raised neo-interactive w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant" type="button">
                  <span className="material-symbols-outlined text-sm">share</span>
                </button>
                <button className="neo-raised neo-interactive w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant" type="button">
                  <span className="material-symbols-outlined text-sm">{a.pinned ? "push_pin" : "push_pin"}</span>
                </button>
              </div>
            </div>
          </NeoCard>
        ))}
      </div>
    </main>
  );
}
