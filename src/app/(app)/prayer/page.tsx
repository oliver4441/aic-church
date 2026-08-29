"use client";
import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { useToast } from "@/components/ui/Toast";
import { getUser } from "@/lib/auth";

const PRAYER_WALL = [
  { id: 1, name: "Sister Grace", request: "Healing for my mother who is in hospital", time: "2h ago", prayed: 24, anonymous: false },
  { id: 2, name: "Anonymous", request: "Pray for my job interview next week", time: "5h ago", prayed: 18, anonymous: true },
  { id: 3, name: "Brother Daniel", request: "Safe travel for our mission team going to Mombasa", time: "1d ago", prayed: 31, anonymous: false },
  { id: 4, name: "Sister Faith", request: "Provision for school fees for my children", time: "1d ago", prayed: 15, anonymous: false },
  { id: 5, name: "Anonymous", request: "Strength during this difficult season of grief", time: "2d ago", prayed: 42, anonymous: true },
  { id: 6, name: "Brother Peter", request: "Marriage restoration and reconciliation", time: "3d ago", prayed: 38, anonymous: false },
];

const CATEGORIES = [
  { id: "healing", label: "Healing", icon: "healing" },
  { id: "provision", label: "Provision", icon: "volunteer_activism" },
  { id: "guidance", label: "Guidance", icon: "explore" },
  { id: "relationships", label: "Relationships", icon: "favorite" },
  { id: "salvation", label: "Salvation", icon: "church" },
  { id: "other", label: "Other", icon: "more_horiz" },
];

export default function PrayerPage() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [category, setCategory] = useState("");
  const [request, setRequest] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [wall, setWall] = useState(PRAYER_WALL);
  const toast = useToast();
  const user = getUser();

  function handleSubmit() {
    if (!request.trim()) {
      toast.error("Please write your prayer request");
      return;
    }

    const newRequest = {
      id: Date.now(),
      name: anonymous ? "Anonymous" : user?.name?.split(" ")[0] || "Member",
      request: request.trim(),
      time: "Just now",
      prayed: 0,
      anonymous,
    };

    setWall([newRequest, ...wall]);
    setSheetOpen(false);
    setRequest("");
    setCategory("");
    setAnonymous(false);
    toast.success("Prayer request shared with the community 🙏");
  }

  function handlePray(id: number) {
    setWall((prev) =>
      prev.map((p) => (p.id === id ? { ...p, prayed: p.prayed + 1 } : p))
    );
    toast.success("🙏 Prayer noted");
  }

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader
        title="Prayer Requests"
        icon="volunteer_activism"
        action={
          <button
            onClick={() => setSheetOpen(true)}
            className="bg-primary text-on-primary w-9 h-9 rounded-full flex items-center justify-center neo-raised"
            type="button"
          >
            <span className="material-symbols-outlined text-xl">add</span>
          </button>
        }
      />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1">Prayer Wall</h2>
          <p className="text-sm text-on-surface-variant">
            Lift one another up in prayer. {wall.length} requests shared.
          </p>
        </section>

        {/* Prayer requests */}
        <div className="flex flex-col gap-3 stagger-children">
          {wall.map((p) => (
            <NeoCard key={p.id} className="p-4">
              <div className="flex items-start gap-3">
                <div className="size-10 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-lg">volunteer_activism</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-on-surface text-sm">{p.name}</p>
                    <span className="text-[10px] text-on-surface-variant">{p.time}</span>
                  </div>
                  <p className="text-sm text-on-surface leading-relaxed">{p.request}</p>
                  <button
                    onClick={() => handlePray(p.id)}
                    className="mt-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full neo-raised neo-interactive text-xs font-semibold text-tertiary"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-sm">volunteer_activism</span>
                    Prayed ({p.prayed})
                  </button>
                </div>
              </div>
            </NeoCard>
          ))}
        </div>
      </div>

      {/* Submit prayer request bottom sheet */}
      <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)} title="Share a Prayer Request">
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block mb-2">
              Category
            </label>
            <div className="grid grid-cols-3 gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  className={`p-3 rounded-xl neo-raised neo-interactive flex flex-col items-center gap-1 ${
                    category === c.id ? "bg-primary text-on-primary" : "text-on-surface-variant"
                  }`}
                  type="button"
                >
                  <span className="material-symbols-outlined text-lg">{c.icon}</span>
                  <span className="text-[10px] font-semibold">{c.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block mb-2">
              Your Request
            </label>
            <textarea
              value={request}
              onChange={(e) => setRequest(e.target.value)}
              rows={4}
              placeholder="Share what's on your heart..."
              className="w-full px-4 py-3 rounded-xl neo-pressed bg-background text-on-surface outline-none resize-none placeholder:text-on-surface-variant/50"
            />
          </div>

          <label className="flex items-center gap-3 cursor-pointer">
            <div
              className={`w-10 h-6 rounded-full transition-colors ${anonymous ? "bg-primary" : "bg-surface-container-highest"}`}
            >
              <div
                className={`size-5 rounded-full bg-on-primary shadow transition-transform mt-0.5 ml-0.5 ${anonymous ? "translate-x-4" : ""}`}
              />
            </div>
            <span className="text-sm text-on-surface">Submit anonymously</span>
          </label>

          <button
            onClick={handleSubmit}
            className="w-full bg-primary text-on-primary font-bold py-3 rounded-xl"
            type="button"
          >
            Share Prayer Request
          </button>
        </div>
      </BottomSheet>
    </main>
  );
}