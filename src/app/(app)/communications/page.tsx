"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

const MESSAGES = [
  { id: 1, from: "Pastor Eli", subject: "Sermon Notes: Walking in Faith", preview: "Please find attached the sermon notes for Sunday's message on walking by faith...", time: "2h ago", unread: true },
  { id: 2, from: "Treasury", subject: "September Report Available", preview: "The September financial report has been uploaded. Please review before the...", time: "1d ago", unread: true },
  { id: 3, from: "Youth Leaders", subject: "Retreat Itinerary", preview: "Dear Pastor, please find attached the proposed itinerary for the upcoming...", time: "2d ago", unread: false },
];

export default function Communications() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Communications" icon="mail" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-4">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">Messages</h2>
          <p className="text-sm text-on-surface-variant">{MESSAGES.filter(m => m.unread).length} unread</p>
        </section>

        <section>
          <SectionTitle title="Inbox" />
          <div className="flex flex-col gap-3">
            {MESSAGES.map((m) => (
              <NeoCard key={m.id} className={`p-4 ${m.unread ? "border-l-4 border-primary" : ""}`}>
                <div className="flex items-start gap-3">
                  <div className="size-10 rounded-full neo-raised flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-lg">person</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className={`font-semibold text-sm ${m.unread ? "text-on-surface" : "text-on-surface-variant"}`}>{m.from}</p>
                      <p className="text-[11px] text-on-surface-variant">{m.time}</p>
                    </div>
                    <p className={`text-sm mt-0.5 ${m.unread ? "text-on-surface font-medium" : "text-on-surface-variant"}`}>{m.subject}</p>
                    <p className="text-xs text-on-surface-variant mt-1 line-clamp-2">{m.preview}</p>
                  </div>
                  {m.unread && <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0 mt-1.5" />}
                </div>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
