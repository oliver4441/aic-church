"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

const SERVICE = {
  date: "Sunday, October 20th",
  theme: "Walking in Faith",
  preacher: "Pastor Eli Kibet",
};

const PROGRAM = [
  { time: "8:00 AM", item: "Doors Open & Praise Team Setup", icon: "door_front" },
  { time: "8:30 AM", item: "Praise & Worship", icon: "music_note" },
  { time: "9:00 AM", item: "Choir Ministration", icon: "groups" },
  { time: "9:30 AM", item: "Prayer & Offertory", icon: "volunteer_activism" },
  { time: "9:45 AM", item: "Scripture Reading", icon: "menu_book" },
  { time: "10:00 AM", item: "Sermon: Walking in Faith", icon: "auto_stories" },
  { time: "11:00 AM", item: "Altar Call & Closing Prayer", icon: "church" },
];

export default function ServiceProgram() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Service Program" icon="calendar_month" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6">
        <NeoCard className="p-6 bg-primary text-on-primary neo-raised">
          <p className="text-xs uppercase tracking-wider opacity-80 mb-1">{SERVICE.date}</p>
          <h2 className="text-2xl font-bold mb-2">{SERVICE.theme}</h2>
          <p className="text-sm opacity-90">{SERVICE.preacher}</p>
        </NeoCard>

        <section>
          <SectionTitle title="Order of Service" icon="schedule" />
          <NeoCard pressed className="p-2">
            {PROGRAM.map((p, i) => (
              <div key={i} className="flex items-center gap-4 p-3">
                <div className="size-10 rounded-full neo-raised flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-lg">{p.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-on-surface">{p.item}</p>
                </div>
                <p className="text-xs font-bold text-on-surface-variant shrink-0">{p.time}</p>
              </div>
            ))}
          </NeoCard>
        </section>
      </div>
    </main>
  );
}
