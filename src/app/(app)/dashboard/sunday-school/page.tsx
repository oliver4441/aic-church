"use client";
import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { StatTile } from "@/components/ui/StatTile";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useLanguage } from "@/context/LanguageContext";
import { useToast } from "@/components/ui/Toast";

const STATS = [
  { label: "Enrolled", value: 156, icon: "school", trend: "+8", trendUp: true },
  { label: "Present Today", value: 124, icon: "how_to_reg", trend: "79%", trendUp: true },
  { label: "Classes", value: 6, icon: "meeting_room", trend: "All active", trendUp: true },
  { label: "Teachers", value: 8, icon: "person", trend: "+1", trendUp: true },
];

const WEEKLY_GUIDE = {
  themeEn: "Faithfulness in Action: The Story of Daniel",
  themeSw: "Uaminifu kwa Kitendo: Hadithi ya Danieli",
  passage: "Daniel 6:10-23",
  memoryVerseEn: "Daniel 6:23 — 'No injury was found on him, because he had trusted in his God.'",
  memoryVerseSw: "Danieli 6:23 — 'Wala haikuonekana madhara yo yote juu yake, kwa sababu alikuwa amemtumaini Mungu wake.'",
  questionsEn: [
    "Why was Daniel faithful in praying three times a day despite the King's decree?",
    "How can young believers stand strong in faith at school and with peers?",
    "What does God's protection of Daniel teach us about trusting Him in hard times?"
  ],
  questionsSw: [
    "Kwa nini Danieli alikuwa mwaminifu kuomba mara tatu kwa siku licha ya amri ya Mfalme?",
    "Je, waamini vijana wanawezaje kusimama imara katika imani shuleni na miongoni mwa rika zao?",
    "Ulinzi wa Mungu kwa Danieli unatufundisha nini kuhusu kumtumaini Yeye nyakati za shida?"
  ],
  quiz: {
    questionEn: "How many times a day did Daniel pray facing Jerusalem?",
    questionSw: "Danieli aliomba mara ngapi kwa siku akielekea Yerusalemu?",
    options: ["1 time", "2 times", "3 times", "5 times"],
    correctIndex: 2
  }
};

const CLASSES = [
  { name: "Beginners (Age 3-5)", teacher: "Sister Mary", attendance: 28, capacity: 35, color: "bg-primary" },
  { name: "Primary (Age 6-9)", teacher: "Brother James", attendance: 34, capacity: 40, color: "bg-tertiary" },
  { name: "Juniors (Age 10-12)", teacher: "Sister Grace", attendance: 29, capacity: 35, color: "bg-secondary" },
  { name: "Youth (Age 13-17)", teacher: "Brother David", attendance: 33, capacity: 40, color: "bg-on-surface-variant" },
];

export default function SundaySchool() {
  const { t, language } = useLanguage();
  const toast = useToast();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizAnswered, setQuizAnswered] = useState(false);

  function handleCheckQuiz() {
    if (selectedOption === null) return;
    setQuizAnswered(true);
    if (selectedOption === WEEKLY_GUIDE.quiz.correctIndex) {
      toast.success(t("correct"));
    } else {
      toast.error(t("tryAgain"));
    }
  }

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title={t("sundaySchoolTitle")} icon="school" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">
            {t("sundaySchoolTitle")}
          </h2>
          <p className="text-sm text-on-surface-variant">Children and youth Christian education</p>
        </section>

        {/* Weekly Study Guide & Lesson Material */}
        <section>
          <SectionTitle title={t("studyGuides")} icon="menu_book" />
          <NeoCard className="p-5 flex flex-col gap-4 border-l-4 border-primary">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-primary-container text-on-primary-container">
                {language === "sw" ? "Somo la Wiki Hii" : "This Week's Lesson"}
              </span>
              <h3 className="font-bold text-on-surface text-lg mt-2">
                {language === "sw" ? WEEKLY_GUIDE.themeSw : WEEKLY_GUIDE.themeEn}
              </h3>
              <p className="text-xs font-semibold text-primary mt-0.5">📖 {WEEKLY_GUIDE.passage}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-container-high border border-outline-variant/50">
              <p className="text-xs font-bold text-secondary uppercase tracking-wider mb-1 flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">bookmark</span>
                {t("memoryVerse")}
              </p>
              <p className="text-sm italic text-on-surface leading-relaxed">
                "{language === "sw" ? WEEKLY_GUIDE.memoryVerseSw : WEEKLY_GUIDE.memoryVerseEn}"
              </p>
            </div>

            <div>
              <p className="text-xs font-bold text-on-surface mb-2 flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-primary">quiz</span>
                {t("discussionQuestions")}
              </p>
              <ul className="flex flex-col gap-2">
                {(language === "sw" ? WEEKLY_GUIDE.questionsSw : WEEKLY_GUIDE.questionsEn).map((q, idx) => (
                  <li key={idx} className="text-xs text-on-surface-variant flex items-start gap-2 bg-background p-2.5 rounded-lg neo-pressed">
                    <span className="font-bold text-primary shrink-0">{idx + 1}.</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Reflection Quiz */}
            <div className="pt-3 border-t border-outline-variant/60">
              <p className="text-xs font-bold text-on-surface mb-2 flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-tertiary">psychology</span>
                {t("reflectionQuiz")}
              </p>
              <p className="text-xs font-semibold text-on-surface mb-3">
                {language === "sw" ? WEEKLY_GUIDE.quiz.questionSw : WEEKLY_GUIDE.quiz.questionEn}
              </p>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {WEEKLY_GUIDE.quiz.options.map((opt, i) => (
                  <button
                    key={opt}
                    onClick={() => { setSelectedOption(i); setQuizAnswered(false); }}
                    className={`p-2.5 rounded-xl text-xs font-semibold neo-raised neo-interactive text-center transition-all ${
                      selectedOption === i ? "bg-primary text-on-primary" : "bg-surface text-on-surface"
                    }`}
                    type="button"
                  >
                    {opt}
                  </button>
                ))}
              </div>
              <button
                onClick={handleCheckQuiz}
                disabled={selectedOption === null}
                className="w-full bg-secondary text-on-secondary py-2.5 rounded-xl text-xs font-bold neo-raised neo-interactive disabled:opacity-50"
                type="button"
              >
                {t("checkAnswer")}
              </button>
            </div>
          </NeoCard>
        </section>

        <section>
          <SectionTitle title="Overview" />
          <div className="grid grid-cols-2 gap-3">
            {STATS.map((s) => (
              <StatTile key={s.label} {...s} />
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Classes" action="Add class" />
          <div className="flex flex-col gap-3 stagger-children">
            {CLASSES.map((c) => (
              <NeoCard key={c.name} className="p-4 transition-token hover:shadow-elevation-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`size-3 rounded-full ${c.color} shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-on-surface text-sm">{c.name}</p>
                    <p className="text-xs text-on-surface-variant">Teacher: {c.teacher}</p>
                  </div>
                  <span className="text-xs font-bold text-primary">{c.attendance}/{c.capacity}</span>
                </div>
                <div className="h-2 bg-surface-container rounded-full neo-pressed overflow-hidden">
                  <div
                    className={`h-full ${c.color} rounded-full`}
                    style={{ width: `${(c.attendance / c.capacity) * 100}%` }}
                  />
                </div>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
