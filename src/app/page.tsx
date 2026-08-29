"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePWAInstall } from "@/components/pwa/PWAInstallProvider";

/**
 * AIC Church — Landing Page
 *
 * Design: A warm, mobile-first PWA landing that feels like
 * opening a church bulletin, not a tech product.
 * No generic templates. Every element earned its place.
 */
export default function LandingPage() {
  const { setShowBanner, isIOS } = usePWAInstall();

  useEffect(() => {
    const count = parseInt(localStorage.getItem("pwa_visits") || "0", 10);
    const newCount = count + 1;
    localStorage.setItem("pwa_visits", String(newCount));

    if (newCount >= 2) {
      const isStandalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        "standalone" in navigator &&
        Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
      if (!isStandalone) {
        setShowBanner(true);
      }
    }
  }, [setShowBanner, isIOS]);

  return (
    <main className="min-h-dvh bg-background text-on-background">
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 1: THE OPENING
          Full screen. Warm. Inviting.
          "Welcome home" energy.
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative min-h-dvh flex flex-col">
        {/* Warm gradient background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(175deg, #7a2e3a 0%, #5c1e27 40%, #3a0e14 80%, #1c0a0e 100%)",
          }}
        />

        {/* Subtle gold warmth from top */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 25% 0%, rgba(181,135,46,0.18) 0%, transparent 55%)",
          }}
        />

        {/* Subtle cross watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <svg
            viewBox="0 0 200 260"
            className="w-48 h-auto opacity-[0.04]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="100" y1="20" x2="100" y2="240" className="text-white" />
            <line x1="40" y1="80" x2="160" y2="80" className="text-white" />
          </svg>
        </div>

        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between px-6 pt-5 pb-4 safe-top">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="w-7 h-7 text-tertiary" fill="currentColor">
              <path d="M12 2L14 8H20L15 12L17 18L12 14L7 18L9 12L4 8H10L12 2Z" />
            </svg>
            <span className="font-display text-lg font-bold text-on-primary tracking-tight">
              AIC
            </span>
          </div>
          <Link
            href="/login"
            className="text-sm font-medium text-on-primary/70 hover:text-on-primary transition-colors"
          >
            Sign in
          </Link>
        </div>

        {/* Hero content — left aligned, bottom heavy */}
        <div className="relative z-10 flex-1 flex flex-col justify-end px-6 pb-10">
          {/* Small label */}
          <div className="flex items-center gap-2.5 mb-5 animate-fade-in">
            <div className="w-6 h-px bg-tertiary/50" />
            <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-tertiary/70">
              African Inland Church
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <span className="block font-display text-[2.75rem] sm:text-[3.25rem] font-bold text-on-primary leading-[1.0] tracking-tight">
              Your church
            </span>
            <span className="block font-display text-[2.75rem] sm:text-[3.25rem] font-bold text-tertiary leading-[1.0] tracking-tight italic">
              in your pocket.
            </span>
          </h1>

          {/* Description */}
          <p
            className="mt-5 text-[15px] text-on-primary/55 max-w-[19rem] leading-relaxed animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Sermons, prayers, giving, and community — everything your faith
            needs, offline and always with you.
          </p>

          {/* Scripture */}
          <div
            className="mt-6 pl-4 border-l border-tertiary/30 animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <p className="text-xs text-on-primary/35 italic leading-relaxed">
              &ldquo;Where two or three gather in my name, there am I with
              them.&rdquo;
            </p>
            <p className="text-[10px] text-on-primary/20 mt-1 font-medium">
              Matthew 18:20
            </p>
          </div>

          {/* CTA */}
          <div
            className="mt-8 flex flex-col gap-3 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <Link
              href="/login"
              className="group flex items-center justify-center gap-2.5 w-full bg-on-primary text-primary font-bold text-[15px] py-[1.1rem] rounded-[1rem] transition-all active:scale-[0.97] shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
            >
              Get started
              <svg
                viewBox="0 0 20 20"
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                />
              </svg>
            </Link>
            <p className="text-center text-xs text-on-primary/30">
              Free for all AIC members
            </p>
          </div>
        </div>

        {/* Bottom safe area fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 2: WHAT YOU GET
          Simple, clear. No fluff.
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="px-6 pt-16 pb-6">
        <div className="max-w-md mx-auto">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-primary/50 mb-3">
            Built for your faith
          </p>
          <h2 className="font-display text-[1.65rem] font-bold text-on-background leading-tight">
            Everything you need,
            <br />
            nothing you don&apos;t.
          </h2>
        </div>
      </section>

      {/* Feature list — clean, single column */}
      <section className="px-6 pb-16">
        <div className="max-w-md mx-auto space-y-3">
          <FeatureItem
            icon="menu_book"
            title="Read the Bible"
            description="48 books from Genesis to Revelation. Search, bookmark, and share verses."
            color="primary"
          />
          <FeatureItem
            icon="play_circle"
            title="Listen to sermons"
            description="Catch up on every Sunday message. Take notes and save favourites."
            color="tertiary"
          />
          <FeatureItem
            icon="volunteer_activism"
            title="Pray together"
            description="Share prayer requests. Pray for your community. Lift each other up."
            color="secondary"
          />
          <FeatureItem
            icon="favorite"
            title="Give with purpose"
            description="Tithe, offering, and building fund — via M-Pesa, card, or bank."
            color="tertiary"
          />
          <FeatureItem
            icon="groups"
            title="Stay connected"
            description="Announcements, events, and your church family — always nearby."
            color="primary"
          />
          <FeatureItem
            icon="wifi_off"
            title="Works offline"
            description="No internet? No problem. The app works wherever you are."
            color="secondary"
          />
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 3: COMMUNITY PROOF
          Real, human, relatable.
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="px-6 py-16 bg-surface-container">
        <div className="max-w-md mx-auto">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-primary/50 mb-3">
            From our community
          </p>
          <h2 className="font-display text-[1.65rem] font-bold text-on-background leading-tight mb-8">
            Trusted by your
            <br />
            <span className="text-primary">church family.</span>
          </h2>

          <div className="space-y-4">
            <Testimonial
              quote="I can read my Bible on the matatu without data. It's changed my morning devotion."
              name="Grace W."
              role="Member since 2021"
            />
            <Testimonial
              quote="As pastor, I can see attendance trends and send announcements instantly."
              name="Rev. James Mwangi"
              role="Senior Pastor"
            />
            <Testimonial
              quote="The prayer wall is beautiful. I feel connected even when I can't make it to church."
              name="Faith N."
              role="Youth Member"
            />
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 4: OFFLINE PROMISE
          The key differentiator.
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="px-6 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="inline-flex items-center justify-center size-16 rounded-2xl bg-tertiary-container mb-6">
            <span
              className="material-symbols-outlined text-3xl text-tertiary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              wifi_off
            </span>
          </div>
          <h2 className="font-display text-[1.5rem] font-bold text-on-background leading-tight mb-3">
            Your faith doesn&apos;t
            <br />
            need Wi-Fi.
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed max-w-xs mx-auto">
            Install AIC Church on your phone and access the Bible, sermons,
            and announcements — even when you&apos;re offline.
          </p>

          {/* Device mockup hint */}
          <div className="mt-8 mx-auto max-w-[240px]">
            <div className="bg-surface rounded-[1.5rem] border-2 border-outline-variant/40 p-3 shadow-lg">
              <div className="bg-background rounded-[1rem] p-4 min-h-[180px] flex flex-col items-center justify-center gap-3">
                <span
                  className="material-symbols-outlined text-3xl text-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  church
                </span>
                <p className="font-display text-sm font-bold text-on-surface">
                  AIC Church
                </p>
                <div className="flex gap-1.5">
                  {[
                    { label: "Bible", icon: "menu_book" },
                    { label: "Sermons", icon: "play_circle" },
                    { label: "Prayer", icon: "volunteer_activism" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col items-center gap-1"
                    >
                      <div className="size-10 rounded-xl bg-surface-container flex items-center justify-center">
                        <span className="material-symbols-outlined text-sm text-primary">
                          {item.icon}
                        </span>
                      </div>
                      <span className="text-[9px] text-on-surface-variant">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
                {/* Fake status bar */}
                <div className="flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-[10px] text-error">
                    wifi_off
                  </span>
                  <span className="text-[9px] text-on-surface-variant">
                    Offline ready
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 4.5: INSTALL APP
          Manual CTA to trigger the PWA install banner.
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="px-6 py-12">
        <div className="max-w-md mx-auto text-center">
          <div className="inline-flex items-center justify-center size-12 rounded-2xl bg-primary-container mb-4">
            <span
              className="material-symbols-outlined text-2xl text-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              download
            </span>
          </div>
          <h2 className="font-display text-[1.4rem] font-bold text-on-background leading-tight mb-2">
            Take it with you
          </h2>
          <p className="text-sm text-on-surface-variant mb-6 max-w-xs mx-auto leading-relaxed">
            Install AIC Church on your phone for quick access and offline use.
          </p>
          <button
            onClick={() => setShowBanner(true)}
            className="inline-flex items-center justify-center gap-2.5 bg-primary text-on-primary font-bold text-[15px] px-8 py-3.5 rounded-[1rem] transition-all active:scale-[0.97] shadow-lg shadow-primary/20"
          >
            Install App
            <svg viewBox="0 0 20 20" className="w-4 h-4" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
              />
            </svg>
          </button>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 5: FINAL CTA
          Clean, simple, inviting.
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="px-6 py-20 pb-28">
        <div className="max-w-md mx-auto text-center">
          <h2 className="font-display text-[1.75rem] font-bold text-on-background leading-tight mb-3">
            Join your church
            <br />
            <span className="text-primary">family today.</span>
          </h2>
          <p className="text-sm text-on-surface-variant mb-8 max-w-xs mx-auto leading-relaxed">
            Download AIC Church and stay connected with your community
            through faith, prayer, and service.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-2.5 bg-primary text-on-primary font-bold text-[15px] px-10 py-4 rounded-[1rem] transition-all active:scale-[0.97] shadow-lg shadow-primary/20"
          >
            Get started
            <svg viewBox="0 0 20 20" className="w-4 h-4" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
              />
            </svg>
          </Link>
          <p className="mt-6 text-xs text-on-surface-variant/40">
            African Inland Church &copy; 2026
          </p>
        </div>
      </section>
    </main>
  );
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    COMPONENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function FeatureItem({
  icon,
  title,
  description,
  color,
}: {
  icon: string;
  title: string;
  description: string;
  color: "primary" | "secondary" | "tertiary";
}) {
  const colorMap = {
    primary: {
      bg: "bg-primary-container/50",
      icon: "text-primary",
    },
    secondary: {
      bg: "bg-secondary-container/50",
      icon: "text-secondary",
    },
    tertiary: {
      bg: "bg-tertiary-container/50",
      icon: "text-tertiary",
    },
  };

  const c = colorMap[color];

  return (
    <div className="flex items-start gap-4 p-4 rounded-2xl bg-surface border border-outline-variant/30 transition-all hover:border-outline-variant/60">
      <div
        className={`size-11 rounded-xl ${c.bg} flex items-center justify-center shrink-0`}
      >
        <span
          className={`material-symbols-outlined text-xl ${c.icon}`}
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          {icon}
        </span>
      </div>
      <div className="min-w-0 pt-0.5">
        <h3 className="text-[15px] font-bold text-on-surface leading-snug">
          {title}
        </h3>
        <p className="text-[13px] text-on-surface-variant leading-relaxed mt-0.5">
          {description}
        </p>
      </div>
    </div>
  );
}

function Testimonial({
  quote,
  name,
  role,
}: {
  quote: string;
  name: string;
  role: string;
}) {
  return (
    <div className="bg-surface rounded-2xl p-5 border border-outline-variant/30">
      <p className="text-[13px] text-on-surface leading-relaxed italic mb-3">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div className="size-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-[10px] font-bold">
          {name
            .split(" ")
            .map((w) => w[0])
            .join("")}
        </div>
        <div>
          <p className="text-xs font-semibold text-on-surface">{name}</p>
          <p className="text-[10px] text-on-surface-variant">{role}</p>
        </div>
      </div>
    </div>
  );
}