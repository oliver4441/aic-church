"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getUser, type User } from "@/lib/auth";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";

const VERSE = {
  text: "For I know the plans I have for you, declares the Lord, plans for welfare and not for evil, to give you a future and a hope.",
  ref: "Jeremiah 29:11",
};

const DEVOTIONALS = [
  {
    day: "Sunday",
    theme: "Rest & Renewal",
    scripture: "Psalm 23:1-3",
    reading: "The Lord is my shepherd, I lack nothing. He makes me lie down in green pastures, he leads me beside quiet waters, he refreshes my soul. He guides me along the right paths for his name\u2019s sake.",
    reflection: "What area of your life needs God\u2019s rest today? Where are you striving when you could be trusting?",
    prayer: "Lord, quiet my restless heart. Help me trust that you are enough. Lead me to still waters today. Amen.",
    color: "primary",
  },
  {
    day: "Monday",
    theme: "Courage & Strength",
    scripture: "Isaiah 40:31",
    reading: "But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.",
    reflection: "Where do you need renewed strength this week? Is there something God is calling you to that feels too big?",
    prayer: "Father, I place my hope in you. Renew my strength for the week ahead. Help me soar above my circumstances. Amen.",
    color: "tertiary",
  },
  {
    day: "Tuesday",
    theme: "Wisdom & Guidance",
    scripture: "Proverbs 3:5-6",
    reading: "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
    reflection: "Is there a decision you\u2019re trying to make on your own? What would it look like to fully surrender it to God?",
    prayer: "God, I confess I often rely on my own understanding. Today I choose to trust you fully. Guide my steps. Amen.",
    color: "secondary",
  },
  {
    day: "Wednesday",
    theme: "Love & Compassion",
    scripture: "1 John 4:7-8",
    reading: "Dear friends, let us love one another, for love comes from God. Everyone who loves has been born of God and knows God. Whoever does not love does not know God, because God is love.",
    reflection: "Who in your life needs to experience God\u2019s love through you today? How can you be His hands and feet?",
    prayer: "Lord, fill me with your love so that it overflows to everyone I meet. Help me see others the way you see them. Amen.",
    color: "primary",
  },
  {
    day: "Thursday",
    theme: "Faith & Trust",
    scripture: "Hebrews 11:1",
    reading: "Now faith is confidence in what we hope for and assurance about what we do not see. By faith the people of old received approval. By faith we understand that the universe was formed at God\u2019s command.",
    reflection: "What is God asking you to trust Him for today, even though you can\u2019t see the outcome?",
    prayer: "Father, strengthen my faith. Help me trust what I cannot see, knowing that you are working all things together for good. Amen.",
    color: "tertiary",
  },
  {
    day: "Friday",
    theme: "Gratitude & Joy",
    scripture: "Psalm 100:4-5",
    reading: "Enter his gates with thanksgiving and his courts with praise; give thanks to him and praise his name. For the Lord is good and his love endures forever; his faithfulness continues through all generations.",
    reflection: "Take a moment to list three things you\u2019re grateful for. How does gratitude change your perspective today?",
    prayer: "Gracious God, thank you for your goodness that never runs out. Open my eyes to see your blessings all around me. Amen.",
    color: "secondary",
  },
  {
    day: "Saturday",
    theme: "Peace & Surrender",
    scripture: "Philippians 4:6-7",
    reading: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds.",
    reflection: "What anxieties are you carrying into the weekend? Can you surrender them to God right now?",
    prayer: "Prince of Peace, I release my worries to you. Guard my heart and mind with your perfect peace. Help me rest in you. Amen.",
    color: "primary",
  },
];

const UPCOMING = [
  { day: "18", month: "Oct", title: "Youth Fellowship Night", loc: "Main Hall", time: "7:00 PM", tag: "Youth" },
  { day: "25", month: "Oct", title: "Thanksgiving Service", loc: "Main Sanctuary", time: "9:00 AM", tag: "Service" },
  { day: "1", month: "Nov", title: "All Saints Day", loc: "Main Sanctuary", time: "8:00 AM", tag: "Special" },
];

const QUICK = [
  { href: "/bible", icon: "menu_book", label: "Bible", color: "bg-primary-container text-primary" },
  { href: "/sermons", icon: "play_circle", label: "Sermons", color: "bg-tertiary-container text-tertiary" },
  { href: "/prayer", icon: "volunteer_activism", label: "Prayer", color: "bg-secondary-container text-secondary" },
  { href: "/offerings", icon: "favorite", label: "Give", color: "bg-tertiary-container text-tertiary" },
  { href: "/announcements", icon: "campaign", label: "Alerts", color: "bg-primary-container text-primary" },
  { href: "/church-info", icon: "church", label: "Church", color: "bg-secondary-container text-secondary" },
];

export default function MemberHome() {
  const [user, setUser] = useState<User | null>(null);
  const toast = useToast();

  useEffect(() => {
    setUser(getUser());
  }, []);

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  })();

  const firstName = user?.name?.split(" ")[0] || "Friend";

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const isSunday = new Date().getDay() === 0;
  const hour = new Date().getHours();
  const isLive = isSunday && hour >= 10 && hour < 12;

  async function handleShare() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Verse of the Day",
          text: `"${VERSE.text}" — ${VERSE.ref}`,
        });
      } catch {}
    } else {
      await navigator.clipboard.writeText(`"${VERSE.text}" — ${VERSE.ref}`);
      toast.success("Verse copied to clipboard!");
    }
  }

  return (
    <main className="min-h-screen bg-background text-on-background pb-28">
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          TOP BAR — warm, minimal
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <header className="sticky top-0 z-40 bg-surface-high/95 backdrop-blur-md shadow-elevation-1">
        <div className="max-w-2xl mx-auto flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="w-6 h-6 text-primary" fill="currentColor">
              <path d="M12 2L14 8H20L15 12L17 18L12 14L7 18L9 12L4 8H10L12 2Z" />
            </svg>
            <span className="font-display text-base font-bold text-on-surface">AIC</span>
          </div>
          <div className="flex items-center gap-2">
          <Link
            href="/notifications"
            className="size-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-token relative"
          >
            <Icon name="notifications" size="md" />
            <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-primary" />
          </Link>
            <Link
              href="/profile"
              className="size-9 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-xs font-bold"
            >
              {firstName[0]}
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-6 pt-6 flex flex-col gap-8 animate-page-enter">
        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            GREETING — warm, personal
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <section className="animate-fade-in">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-primary/50 mb-2">
            {today}
          </p>
          <h1 className="font-display text-[2rem] font-bold text-on-surface leading-[1.1] tracking-tight">
            {greeting},<br />
            <span className="text-primary">{firstName}</span>
          </h1>
        </section>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            VERSE OF THE DAY — editorial treatment
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <section
          className="animate-fade-in"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="relative bg-surface rounded-2xl border border-outline-variant/30 overflow-hidden">
            {/* Subtle gold accent line at top */}
            <div className="h-1 bg-gradient-to-r from-tertiary/60 via-tertiary/30 to-transparent" />

            <div className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Icon name="auto_stories" size="md" className="text-tertiary" fill />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-tertiary/70">
                    Verse of the Day
                  </span>
                </div>
                <button
                  onClick={handleShare}
                  className="size-8 rounded-full flex items-center justify-center text-on-surface-variant/50 hover:text-on-surface-variant hover:bg-surface-container transition-token"
                  type="button"
                  aria-label="Share verse"
                >
                  <Icon name="share" size="sm" />
                </button>
              </div>

              <blockquote className="font-display text-lg font-semibold text-on-surface leading-snug italic">
                &ldquo;{VERSE.text}&rdquo;
              </blockquote>

              <p className="mt-3 text-xs font-medium text-on-surface-variant/60 text-right">
                — {VERSE.ref}
              </p>
            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            DAILY DEVOTIONAL — today\u2019s reading
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <section
          className="animate-fade-in"
          style={{ animationDelay: "0.15s" }}
        >
          {(() => {
            const todayIdx = new Date().getDay();
            const dev = DEVOTIONALS[todayIdx];
            const accentMap: Record<string, { border: string; bg: string; text: string; iconBg: string }> = {
              primary: { border: "border-primary/20", bg: "bg-primary-container/30", text: "text-primary", iconBg: "bg-primary" },
              tertiary: { border: "border-tertiary/20", bg: "bg-tertiary-container/30", text: "text-tertiary", iconBg: "bg-tertiary" },
              secondary: { border: "border-secondary/20", bg: "bg-secondary-container/30", text: "text-secondary", iconBg: "bg-secondary" },
            };
            const accent = accentMap[dev.color] || accentMap.primary;
            return (
              <div className={`rounded-2xl border ${accent.border} overflow-hidden bg-surface`}>
                {/* Header */}
                <div className="px-5 pt-5 pb-0">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className={`size-8 rounded-lg flex items-center justify-center ${accent.iconBg}/15`}>
                      <Icon name="auto_stories" size="sm" className={accent.text} fill />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant/50">
                        Daily Devotional
                      </p>
                      <p className={`text-xs font-semibold ${accent.text}`}>{dev.day}</p>
                    </div>
                  </div>

                  {/* Theme */}
                  <h3 className="font-display text-[1.25rem] font-bold text-on-surface leading-tight mb-1">
                    {dev.theme}
                  </h3>
                  <p className="text-xs font-medium text-on-surface-variant/60">
                    {dev.scripture}
                  </p>
                </div>

                {/* Reading */}
                <div className="px-5 pt-4">
                  <div className="pl-4 border-l-2 border-tertiary/25">
                    <p className="text-[15px] leading-[1.75] text-on-surface italic">
                      {dev.reading}
                    </p>
                  </div>
                </div>

                {/* Reflection */}
                <div className="px-5 pt-5">
                  <div className={`p-4 rounded-xl ${accent.bg}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <Icon name="psychology" size="sm" className={accent.text} />
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant/60">
                        Reflect
                      </span>
                    </div>
                    <p className="text-[14px] leading-relaxed text-on-surface">
                      {dev.reflection}
                    </p>
                  </div>
                </div>

                {/* Prayer */}
                <div className="px-5 pt-4 pb-5">
                  <div className="p-4 rounded-xl bg-surface-container/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon name="volunteer_activism" size="sm" className={accent.text} />
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant/60">
                        Prayer
                      </span>
                    </div>
                    <p className="text-[14px] leading-relaxed text-on-surface-variant italic">
                      {dev.prayer}
                    </p>
                  </div>
                </div>

                {/* Daily progress dots */}
                <div className="px-5 pb-4">
                  <div className="flex items-center justify-center gap-1.5">
                    {DEVOTIONALS.map((d, i) => (
                      <div
                        key={i}
                        className={`rounded-full transition-all ${
                          i === todayIdx
                            ? `size-2 ${accent.iconBg}`
                            : "size-1.5 bg-outline-variant/40"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}
        </section>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            QUICK ACCESS — clean 2-column grid
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <section
          className="animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="grid grid-cols-3 gap-3 stagger-children">
            {QUICK.map((q) => (
              <Link
                key={q.href}
                href={q.href}
                className="flex flex-col items-center gap-2.5 p-4 rounded-2xl bg-surface border border-outline-variant/30 transition-token hover:shadow-sm active:scale-[0.97]"
              >
                <div className={`size-11 rounded-xl ${q.color} flex items-center justify-center`}>
                  <Icon name={q.icon} size="md" fill />
                </div>
                <span className="text-xs font-semibold text-on-surface">{q.label}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            NEXT SERVICE — warm gradient card
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <section
          className="animate-fade-in"            style={{ animationDelay: "0.25s" }}
        >
          <Link href="/announcements/program" className="block">
            <div className="relative rounded-2xl overflow-hidden border border-outline-variant/30">
              {/* Gradient background */}
              <div
                className="absolute inset-0"
                style={{
                  background: isLive
                    ? "linear-gradient(135deg, #7a2e3a, #5c1e27)"
                    : "linear-gradient(135deg, var(--surface-container-high), var(--surface-container))",
                }}
              />

              <div className="relative p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`flex items-center gap-1.5 text-xs font-bold ${isLive ? "text-on-primary/80" : "text-primary"}`}>
                    {isLive ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-error animate-pulse" />
                        Live Now
                      </>
                    ) : (
                      <>
                        <Icon name="schedule" size="sm" />
                        Next Service
                      </>
                    )}
                  </div>
                  <Icon name="arrow_forward" size="md" className={isLive ? "text-on-primary/50" : "text-on-surface-variant/40"} />
                </div>

                <h3 className={`font-display text-lg font-bold mb-1 ${isLive ? "text-on-primary" : "text-on-surface"}`}>
                  Sunday Morning Worship
                </h3>
                <p className={`text-sm ${isLive ? "text-on-primary/70" : "text-on-surface-variant"}`}>
                  {isLive ? "Happening now — join us" : "Sunday 10:00 AM — 11:30 AM"}
                </p>

                {isLive && (
                  <div className="mt-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-on-primary/80">play_circle</span>
                    <span className="text-sm font-semibold text-on-primary/90">Join Live Stream</span>
                  </div>
                )}
              </div>
            </div>
          </Link>
        </section>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            UPCOMING EVENTS — clean list
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <section
          className="animate-fade-in"            style={{ animationDelay: "0.3s" }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold text-on-surface">Upcoming</h2>
            <Link href="/announcements" className="text-xs font-semibold text-primary hover:underline">
              See all
            </Link>
          </div>

          <div className="space-y-2 stagger-children">
            {UPCOMING.map((e) => (
              <Link
                key={e.day + e.month}
                href="/announcements"
                className="flex items-center gap-4 p-3.5 rounded-xl bg-surface border border-outline-variant/30 transition-all hover:border-outline-variant/60 active:scale-[0.98]"
              >
                {/* Date badge */}
                <div className="w-12 h-12 rounded-xl bg-primary-container/50 flex flex-col items-center justify-center shrink-0">
                  <span className="text-[9px] font-bold uppercase text-primary/70 leading-none">
                    {e.month}
                  </span>
                  <span className="text-lg font-bold text-primary leading-none mt-0.5">
                    {e.day}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="font-semibold text-on-surface text-sm truncate">{e.title}</p>
                  </div>
                  <p className="text-xs text-on-surface-variant">
                    {e.loc} &middot; {e.time}
                  </p>
                </div>

                <span className="text-on-surface-variant/30 text-lg shrink-0">
                  <Icon name="chevron_right" size="md" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            QUICK LINKS — prayer + church info
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <section
          className="animate-fade-in"            style={{ animationDelay: "0.35s" }}
        >
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/prayer"
              className="flex items-center gap-3 p-4 rounded-xl bg-surface border border-outline-variant/30 transition-all hover:border-outline-variant/60 active:scale-[0.98]"
            >
              <div className="size-10 rounded-xl bg-secondary-container/50 flex items-center justify-center shrink-0">
                <Icon name="volunteer_activism" size="md" className="text-secondary" fill />
              </div>
              <div>
                <p className="text-sm font-semibold text-on-surface">Prayer</p>
                <p className="text-[10px] text-on-surface-variant">Share &amp; pray</p>
              </div>
            </Link>

            <Link
              href="/church-info"
              className="flex items-center gap-3 p-4 rounded-xl bg-surface border border-outline-variant/30 transition-all hover:border-outline-variant/60 active:scale-[0.98]"
            >
              <div className="size-10 rounded-xl bg-primary-container/50 flex items-center justify-center shrink-0">
                <Icon name="church" size="md" className="text-primary" fill />
              </div>
              <div>
                <p className="text-sm font-semibold text-on-surface">Church</p>
                <p className="text-[10px] text-on-surface-variant">Times &amp; info</p>
              </div>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}