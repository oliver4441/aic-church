"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getUser, type User } from "@/lib/auth";
import { useToast } from "@/components/ui/Toast";

const VERSE = {
  text: "For I know the plans I have for you, declares the Lord, plans for welfare and not for evil, to give you a future and a hope.",
  ref: "Jeremiah 29:11",
};

const UPCOMING = [
  { day: "18", month: "Oct", title: "Youth Fellowship Night", loc: "Main Hall", time: "7:00 PM", tag: "Youth" },
  { day: "25", month: "Oct", title: "Thanksgiving Service", loc: "Main Sanctuary", time: "9:00 AM", tag: "Service" },
  { day: "1", month: "Nov", title: "All Saints Day", loc: "Main Sanctuary", time: "8:00 AM", tag: "Special" },
];

const QUICK = [
  { href: "/bible", icon: "menu_book", label: "Bible", color: "bg-primary-container text-primary" },
  { href: "/sermons", icon: "play_circle", label: "Sermons", color: "bg-tertiary-container text-tertiary" },
  { href: "/prayer", icon: "volunteer_activism", label: "Prayer", color: "bg-secondary-container text-secondary" },
  { href: "/connect", icon: "favorite", label: "Give", color: "bg-tertiary-container text-tertiary" },
  { href: "/announcements", icon: "campaign", label: "Alerts", color: "bg-primary-container text-primary" },
  { href: "/members", icon: "groups", label: "People", color: "bg-secondary-container text-secondary" },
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
      <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-outline-variant/30">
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
              className="size-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors relative"
            >
              <span className="material-symbols-outlined text-xl">notifications</span>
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
                  <span
                    className="material-symbols-outlined text-tertiary text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    auto_stories
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-tertiary/70">
                    Verse of the Day
                  </span>
                </div>
                <button
                  onClick={handleShare}
                  className="size-8 rounded-full flex items-center justify-center text-on-surface-variant/50 hover:text-on-surface-variant hover:bg-surface-container transition-all"
                  type="button"
                  aria-label="Share verse"
                >
                  <span className="material-symbols-outlined text-base">share</span>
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
            QUICK ACCESS — clean 2-column grid
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <section
          className="animate-fade-in"
          style={{ animationDelay: "0.15s" }}
        >
          <div className="grid grid-cols-3 gap-3 stagger-children">
            {QUICK.map((q) => (
              <Link
                key={q.href}
                href={q.href}
                className="flex flex-col items-center gap-2.5 p-4 rounded-2xl bg-surface border border-outline-variant/30 transition-all hover:border-outline-variant/60 hover:shadow-sm active:scale-[0.97]"
              >
                <div className={`size-11 rounded-xl ${q.color} flex items-center justify-center`}>
                  <span
                    className="material-symbols-outlined text-xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {q.icon}
                  </span>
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
          className="animate-fade-in"
          style={{ animationDelay: "0.2s" }}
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
                        <span className="material-symbols-outlined text-sm">schedule</span>
                        Next Service
                      </>
                    )}
                  </div>
                  <span className={`material-symbols-outlined text-lg ${isLive ? "text-on-primary/50" : "text-on-surface-variant/40"}`}>
                    arrow_forward
                  </span>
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
          className="animate-fade-in"
          style={{ animationDelay: "0.25s" }}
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

                <span className="material-symbols-outlined text-on-surface-variant/30 text-lg shrink-0">
                  chevron_right
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            QUICK LINKS — prayer + church info
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <section
          className="animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/prayer"
              className="flex items-center gap-3 p-4 rounded-xl bg-surface border border-outline-variant/30 transition-all hover:border-outline-variant/60 active:scale-[0.98]"
            >
              <div className="size-10 rounded-xl bg-secondary-container/50 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-lg text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  volunteer_activism
                </span>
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
                <span className="material-symbols-outlined text-lg text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  church
                </span>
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