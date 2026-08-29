"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { QuickAction } from "@/components/ui/QuickAction";
import { getUser, type User } from "@/lib/auth";
import { useToast } from "@/components/ui/Toast";

const VERSE = {
  text: "For I know the plans I have for you, declares the Lord, plans for welfare and not for evil, to give you a future and a hope.",
  ref: "Jeremiah 29:11",
};

const UPCOMING = [
  { day: "Oct", date: "18", title: "Youth Fellowship Night", loc: "Main Hall", time: "7:00 PM" },
  { day: "Oct", date: "25", title: "Thanksgiving Service", loc: "Main Sanctuary", time: "9:00 AM" },
  { day: "Nov", date: "1", title: "All Saints Day", loc: "Main Sanctuary", time: "8:00 AM" },
];

const QUICK_LINKS = [
  { href: "/sermons", icon: "play_circle", label: "Sermons" },
  { href: "/bible", icon: "menu_book", label: "Bible" },
  { href: "/announcements", icon: "campaign", label: "Alerts" },
  { href: "/connect", icon: "favorite", label: "Give" },
  { href: "/members", icon: "diversity_3", label: "People" },
  { href: "/connect/worship", icon: "headphones", label: "Worship" },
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
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="AIC Church" icon="church" iconFilled />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        {/* Greeting */}
        <section>
          <h2 className="text-3xl font-semibold text-on-surface mb-1">
            {greeting}, {firstName}
          </h2>
          <p className="text-sm text-on-surface-variant font-medium">{today}</p>
        </section>

        {/* Verse of the Day */}
        <NeoCard>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-tertiary">
              <span className="material-symbols-outlined text-xl">auto_stories</span>
              <h3 className="font-semibold text-sm uppercase tracking-wide">Verse of the Day</h3>
            </div>
            <button
              onClick={handleShare}
              className="w-8 h-8 rounded-full neo-raised neo-interactive flex items-center justify-center text-on-surface-variant"
              type="button"
            >
              <span className="material-symbols-outlined text-sm">share</span>
            </button>
          </div>
          <p className="text-lg italic text-on-surface mb-3 leading-relaxed">
            &ldquo;{VERSE.text}&rdquo;
          </p>
          <p className="text-sm font-semibold text-on-surface-variant text-right">
            &mdash; {VERSE.ref}
          </p>
        </NeoCard>

        {/* Quick Access */}
        <section>
          <SectionTitle title="Quick Access" />
          <div className="grid grid-cols-3 gap-3 stagger-children">
            {QUICK_LINKS.map((q) => (
              <QuickAction key={q.href} href={q.href} icon={q.icon} label={q.label} />
            ))}
          </div>
        </section>

        {/* Live stream / Next service card */}
        {(() => {
          const now = new Date();
          const isSunday = now.getDay() === 0;
          const hours = now.getHours();
          const minutes = now.getMinutes();
          const isLive = isSunday && hours >= 10 && (hours < 11 || (hours === 11 && minutes <= 30));

          return (
            <>
              <NeoCard pressed className="h-40 overflow-hidden relative">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary/30 text-[80px]" aria-hidden="true" style={{ fontVariationSettings: "'FILL' 1" }}>
                    church
                  </span>
                </div>
                <div className={`absolute top-3 left-3 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1 ${isLive ? "bg-surface/90 text-primary" : "bg-surface/90 text-on-surface-variant"}`}>
                  {isLive ? (
                    <>
                      <span className="w-2 h-2 rounded-full bg-error animate-pulse" />
                      Live Now
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-xs" aria-hidden="true">schedule</span>
                      Next Service
                    </>
                  )}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-white font-semibold text-sm">Sunday Morning Worship</p>
                  <p className="text-white/80 text-xs">{isLive ? "Happening now" : "Sunday 10:00 AM - 11:30 AM"}</p>
                </div>
              </NeoCard>

              {isLive && (
                <Link
                  href="/connect/worship"
                  className="block w-full bg-background neo-raised neo-interactive font-semibold text-primary flex items-center justify-center gap-2 py-3 rounded-xl"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">play_circle</span>
                  Join Live Stream
                </Link>
              )}
            </>
          );
        })()}

        {/* Upcoming Events */}
        <section>
          <SectionTitle title="Upcoming Events" action="See all" />
          <div className="flex flex-col gap-3 stagger-children">
            {UPCOMING.map((e) => (
              <NeoCard key={e.date} className="flex items-center gap-4 p-4">
                <div className="w-14 h-14 rounded-xl neo-pressed flex flex-col items-center justify-center text-primary shrink-0">
                  <span className="text-xs font-bold uppercase leading-none">{e.day}</span>
                  <span className="text-xl font-bold leading-none">{e.date}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-on-surface text-sm truncate">{e.title}</p>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {e.loc} &bull; {e.time}
                  </p>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant text-xl shrink-0">
                  chevron_right
                </span>
              </NeoCard>
            ))}
          </div>
        </section>

        {/* Church Info CTA */}
        <Link
          href="/announcements/program"
          className="block w-full text-center bg-primary-container text-on-primary-container font-semibold text-sm py-4 rounded-xl neo-raised neo-interactive"
        >
          <span className="material-symbols-outlined text-lg align-middle mr-2">calendar_month</span>
          View Today&apos;s Service Program
        </Link>
      </div>
    </main>
  );
}