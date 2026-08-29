"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useToast } from "@/components/ui/Toast";

const SERVICES = [
  { name: "Sunday Worship", time: "9:00 AM - 11:30 AM", day: "Sunday", icon: "church", primary: true },
  { name: "Sunday School", time: "7:30 AM - 8:45 AM", day: "Sunday", icon: "school" },
  { name: "Bible Study", time: "6:00 PM - 7:30 PM", day: "Wednesday", icon: "menu_book" },
  { name: "Youth Fellowship", time: "5:00 PM - 7:00 PM", day: "Friday", icon: "groups" },
  { name: "Prayer Meeting", time: "5:30 AM - 6:30 AM", day: "Thursday", icon: "volunteer_activism" },
  { name: "Choir Practice", time: "5:00 PM - 7:00 PM", day: "Thursday", icon: "music_note" },
];

const PASTORS = [
  { name: "Rev. James Mwangi", role: "Senior Pastor", phone: "+254 712 345 007", email: "pastor@aic-church.org" },
  { name: "Pastor Eli Kibet", role: "Associate Pastor", phone: "+254 723 456 001", email: "eli@aic-church.org" },
  { name: "Rev. Mary Wanjiku", role: "Assistant Pastor", phone: "+254 734 567 002", email: "mary@aic-church.org" },
];

export default function ChurchInfo() {
  const toast = useToast();

  function handleCopy(text: string) {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  }

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Church Info" icon="info" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        {/* Church header */}
        <NeoCard className="p-6 bg-gradient-to-br from-primary to-[#5c1e27] text-on-primary">
          <div className="flex items-center gap-3 mb-4">
            <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              church
            </span>
            <div>
              <h2 className="font-display text-xl font-bold">African Inland Church</h2>
              <p className="text-sm opacity-80">AIC Nairobi</p>
            </div>
          </div>
          <p className="text-sm opacity-90 italic">
            &ldquo;For where two or three gather in my name, I am there with them.&rdquo;
          </p>
          <p className="text-xs opacity-70 mt-1">&mdash; Matthew 18:20</p>
        </NeoCard>

        {/* Service Times */}
        <section>
          <SectionTitle title="Service Times" icon="schedule" />
          <div className="flex flex-col gap-2 stagger-children">
            {SERVICES.map((s) => (
              <NeoCard key={s.name} className={`p-4 flex items-center gap-4 ${s.primary ? "border-l-4 border-primary" : ""}`}>
                <div className={`size-11 rounded-full flex items-center justify-center shrink-0 ${s.primary ? "bg-primary text-on-primary" : "neo-pressed text-primary"}`}>
                  <span className="material-symbols-outlined text-lg">{s.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-on-surface text-sm">{s.name}</p>
                  <p className="text-xs text-on-surface-variant">{s.day} &middot; {s.time}</p>
                </div>
                {s.primary && (
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container">
                    Main
                  </span>
                )}
              </NeoCard>
            ))}
          </div>
        </section>

        {/* Pastoral Team */}
        <section>
          <SectionTitle title="Pastoral Team" icon="person" />
          <div className="flex flex-col gap-2 stagger-children">
            {PASTORS.map((p) => (
              <NeoCard key={p.name} className="p-4 flex items-center gap-4">
                <div className="size-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold">
                    {p.name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-on-surface text-sm">{p.name}</p>
                  <p className="text-xs text-on-surface-variant">{p.role}</p>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => handleCopy(p.phone)} className="size-8 rounded-full neo-raised neo-interactive flex items-center justify-center text-primary" type="button">
                    <span className="material-symbols-outlined text-base">call</span>
                  </button>
                  <button onClick={() => handleCopy(p.email)} className="size-8 rounded-full neo-raised neo-interactive flex items-center justify-center text-primary" type="button">
                    <span className="material-symbols-outlined text-base">mail</span>
                  </button>
                </div>
              </NeoCard>
            ))}
          </div>
        </section>

        {/* Location & Contact */}
        <section>
          <SectionTitle title="Location & Contact" icon="location_on" />
          <NeoCard className="p-4 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">location_on</span>
              <div>
                <p className="text-sm font-semibold text-on-surface">AIC Nairobi Main Church</p>
                <p className="text-xs text-on-surface-variant">Kenyatta Avenue, Nairobi, Kenya</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">call</span>
              <div>
                <p className="text-sm font-semibold text-on-surface">+254 20 222 3333</p>
                <p className="text-xs text-on-surface-variant">Office hours: Mon-Fri 8AM-5PM</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">mail</span>
              <div>
                <p className="text-sm font-semibold text-on-surface">info@aic-church.org</p>
                <p className="text-xs text-on-surface-variant">General inquiries</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">public</span>
              <div>
                <p className="text-sm font-semibold text-on-surface">www.aic-church.org</p>
                <p className="text-xs text-on-surface-variant">Official website</p>
              </div>
            </div>
          </NeoCard>
        </section>

        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => { navigator.clipboard.writeText("+254202223333"); toast.success("Phone number copied!"); }}
            className="bg-primary text-on-primary py-3 rounded-xl neo-raised neo-interactive font-semibold flex items-center justify-center gap-2"
            type="button"
          >
            <span className="material-symbols-outlined">call</span> Call
          </button>
          <button
            onClick={() => toast.info("Directions coming soon")}
            className="neo-raised neo-interactive py-3 rounded-xl font-semibold text-on-surface flex items-center justify-center gap-2"
            type="button"
          >
            <span className="material-symbols-outlined">directions</span> Directions
          </button>
        </div>
      </div>
    </main>
  );
}