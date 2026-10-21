"use client";
import { useState, useEffect } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { useToast } from "@/components/ui/Toast";
import { getUser } from "@/lib/auth";
import { useLanguage } from "@/context/LanguageContext";

interface PrayerItem {
  id: number;
  name: string;
  request: string;
  time: string;
  prayed: number;
  anonymous: boolean;
  category: string;
  answered: boolean;
  testimony?: string;
}

const INITIAL_WALL: PrayerItem[] = [
  { id: 1, name: "Sister Grace", request: "Healing for my mother who is in hospital", time: "2h ago", prayed: 24, anonymous: false, category: "healing", answered: false },
  { id: 2, name: "Anonymous", request: "Pray for my job interview next week", time: "5h ago", prayed: 18, anonymous: true, category: "provision", answered: false },
  { id: 3, name: "Brother Daniel", request: "Safe travel for our mission team going to Mombasa", time: "1d ago", prayed: 31, anonymous: false, category: "guidance", answered: true, testimony: "Praise God! The team arrived safely and 15 people accepted Christ during the crusade!" },
  { id: 4, name: "Sister Faith", request: "Provision for school fees for my children", time: "1d ago", prayed: 15, anonymous: false, category: "provision", answered: false },
  { id: 5, name: "Anonymous", request: "Strength during this difficult season of grief", time: "2d ago", prayed: 42, anonymous: true, category: "other", answered: false },
];

const CATEGORIES = [
  { id: "all", labelEn: "All", labelSw: "Yote", icon: "select_all" },
  { id: "healing", labelEn: "Healing", labelSw: "Uponyaji", icon: "healing" },
  { id: "provision", labelEn: "Provision", labelSw: "Riziki", icon: "volunteer_activism" },
  { id: "guidance", labelEn: "Guidance", labelSw: "Uongozi", icon: "explore" },
  { id: "answered", labelEn: "Answered 🙏", labelSw: "Yaliyojibiwa 🙏", icon: "task_alt" },
];

export default function PrayerPage() {
  const { t, language } = useLanguage();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [testimonySheetOpen, setTestimonySheetOpen] = useState(false);
  const [selectedPrayerId, setSelectedPrayerId] = useState<number | null>(null);
  const [testimonyText, setTestimonyText] = useState("");

  const [category, setCategory] = useState("all");
  const [request, setRequest] = useState("");
  const [requestCategory, setRequestCategory] = useState("healing");
  const [anonymous, setAnonymous] = useState(false);

  const [wall, setWall] = useState<PrayerItem[]>(INITIAL_WALL);
  const toast = useToast();
  const user = getUser();

  useEffect(() => {
    const saved = localStorage.getItem("aic_prayer_wall");
    if (saved) {
      try { setWall(JSON.parse(saved)); } catch {}
    }
  }, []);

  const saveWall = (updated: PrayerItem[]) => {
    setWall(updated);
    localStorage.setItem("aic_prayer_wall", JSON.stringify(updated));
  };

  function handleSubmitRequest() {
    if (!request.trim()) {
      toast.error(language === "sw" ? "Tafadhali andika ombi lako" : "Please write your prayer request");
      return;
    }

    const newRequest: PrayerItem = {
      id: Date.now(),
      name: anonymous ? (language === "sw" ? "Bila Jina" : "Anonymous") : user?.name?.split(" ")[0] || "Member",
      request: request.trim(),
      time: language === "sw" ? "Hivi sasa" : "Just now",
      prayed: 0,
      anonymous,
      category: requestCategory,
      answered: false,
    };

    saveWall([newRequest, ...wall]);
    setSheetOpen(false);
    setRequest("");
    setAnonymous(false);
    toast.success(language === "sw" ? "Ombi lako limeshirikiwa na kanisa 🙏" : "Prayer request shared with the community 🙏");
  }

  function handlePray(id: number) {
    const updated = wall.map((p) => (p.id === id ? { ...p, prayed: p.prayed + 1 } : p));
    saveWall(updated);
    toast.success(language === "sw" ? "🙏 Ombi limeandikwa" : "🙏 Prayer noted");
  }

  function handleOpenTestimony(id: number) {
    setSelectedPrayerId(id);
    setTestimonySheetOpen(true);
  }

  function handleAddTestimony() {
    if (!selectedPrayerId || !testimonyText.trim()) return;
    const updated = wall.map((p) =>
      p.id === selectedPrayerId ? { ...p, answered: true, testimony: testimonyText.trim() } : p
    );
    saveWall(updated);
    setTestimonySheetOpen(false);
    setTestimonyText("");
    setSelectedPrayerId(null);
    toast.success(language === "sw" ? "🙌 Ushuhuda umehifadhiwa! Mungu aitukuzwe!" : "🙌 Praise Testimony saved! Glory to God!");
  }

  const filteredWall = wall.filter((item) => {
    if (category === "all") return true;
    if (category === "answered") return item.answered;
    return item.category === category && !item.answered;
  });

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader
        title={t("prayerWallTitle")}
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

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-5 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1">{t("prayerWallTitle")}</h2>
          <p className="text-sm text-on-surface-variant">
            {t("prayerWallSubtitle")} {wall.length} {language === "sw" ? "maombi yameshirikiwa." : "requests shared."}
          </p>
        </section>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 flex items-center gap-1.5 transition-all neo-raised neo-interactive ${
                category === cat.id ? "bg-primary text-on-primary" : "bg-surface text-on-surface-variant"
              }`}
              type="button"
            >
              <span className="material-symbols-outlined text-base">{cat.icon}</span>
              {language === "sw" ? cat.labelSw : cat.labelEn}
            </button>
          ))}
        </div>

        {/* Prayer Feed */}
        <div className="flex flex-col gap-3 stagger-children">
          {filteredWall.map((p) => (
            <NeoCard key={p.id} className={`p-4 ${p.answered ? "border-l-4 border-emerald-500 bg-emerald-500/5" : ""}`}>
              <div className="flex items-start gap-3">
                <div className={`size-10 rounded-full flex items-center justify-center shrink-0 ${
                  p.answered ? "bg-emerald-100 text-emerald-800" : "bg-tertiary-container text-on-tertiary-container"
                }`}>
                  <span className="material-symbols-outlined text-lg">
                    {p.answered ? "task_alt" : "volunteer_activism"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-on-surface text-sm">{p.name}</p>
                    <span className="text-[10px] text-on-surface-variant">{p.time}</span>
                  </div>

                  <p className="text-sm text-on-surface leading-relaxed mb-2">{p.request}</p>

                  {p.answered && p.testimony && (
                    <div className="my-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-on-surface">
                      <p className="font-bold text-emerald-700 flex items-center gap-1 mb-1">
                        <span className="material-symbols-outlined text-sm">auto_awesome</span>
                        {t("shareTestimony")}:
                      </p>
                      <p className="italic">{p.testimony}</p>
                    </div>
                  )}

                  <div className="mt-3 flex items-center justify-between pt-2 border-t border-outline-variant/50">
                    <button
                      onClick={() => handlePray(p.id)}
                      className="flex items-center gap-1.5 px-3 py-1 rounded-full neo-raised neo-interactive text-xs font-semibold text-tertiary"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-sm">volunteer_activism</span>
                      {t("prayedCount")} ({p.prayed})
                    </button>

                    {!p.answered && (
                      <button
                        onClick={() => handleOpenTestimony(p.id)}
                        className="text-xs text-emerald-600 font-semibold hover:underline flex items-center gap-1"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-sm">task_alt</span>
                        {t("markAnswered")}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </NeoCard>
          ))}
        </div>
      </div>

      {/* Share Request Sheet */}
      <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)} title={t("sharePrayerRequest")}>
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block mb-2">
              {t("category")}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {CATEGORIES.filter((c) => c.id !== "all" && c.id !== "answered").map((c) => (
                <button
                  key={c.id}
                  onClick={() => setRequestCategory(c.id)}
                  className={`p-2.5 rounded-xl neo-raised neo-interactive flex flex-col items-center gap-1 ${
                    requestCategory === c.id ? "bg-primary text-on-primary" : "text-on-surface-variant"
                  }`}
                  type="button"
                >
                  <span className="material-symbols-outlined text-base">{c.icon}</span>
                  <span className="text-[10px] font-semibold">{language === "sw" ? c.labelSw : c.labelEn}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block mb-2">
              {t("yourRequest")}
            </label>
            <textarea
              value={request}
              onChange={(e) => setRequest(e.target.value)}
              rows={4}
              placeholder={language === "sw" ? "Andika kilicho moyoni mwako..." : "Share what's on your heart..."}
              className="w-full px-4 py-3 rounded-xl neo-pressed bg-background text-on-surface outline-none resize-none placeholder:text-on-surface-variant/50 text-sm"
            />
          </div>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
              className="accent-primary size-4"
            />
            <span className="text-xs font-semibold text-on-surface">{t("anonymous")}</span>
          </label>

          <button
            onClick={handleSubmitRequest}
            className="w-full bg-primary text-on-primary font-bold py-3 rounded-xl neo-raised neo-interactive"
            type="button"
          >
            {t("submit")}
          </button>
        </div>
      </BottomSheet>

      {/* Share Praise Testimony Sheet */}
      <BottomSheet open={testimonySheetOpen} onClose={() => setTestimonySheetOpen(false)} title={t("shareTestimony")}>
        <div className="flex flex-col gap-4">
          <p className="text-xs text-on-surface-variant">
            {language === "sw"
              ? "Shiriki jinsi Mungu alivyojibu maombi haya ili kuwatia moyo wengine!"
              : "Share how God answered this prayer to encourage the community!"}
          </p>
          <textarea
            value={testimonyText}
            onChange={(e) => setTestimonyText(e.target.value)}
            rows={4}
            placeholder={language === "sw" ? "Andika ushuhuda wako wa sifa..." : "Write your praise testimony..."}
            className="w-full px-4 py-3 rounded-xl neo-pressed bg-background text-on-surface outline-none resize-none text-sm"
          />
          <button
            onClick={handleAddTestimony}
            className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl neo-raised neo-interactive"
            type="button"
          >
            {t("shareTestimony")}
          </button>
        </div>
      </BottomSheet>
    </main>
  );
}
