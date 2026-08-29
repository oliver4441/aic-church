"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  isPushSupported,
  enablePushNotifications,
} from "@/lib/notifications";
import { getUser, type User } from "@/lib/auth";
import { getHomeForRole } from "@/lib/roles";

const INTERESTS = [
  { id: "bible", icon: "menu_book", label: "Read the Bible", desc: "48 books, search, bookmark" },
  { id: "sermons", icon: "play_circle", label: "Listen to Sermons", desc: "Catch up on every message" },
  { id: "prayer", icon: "volunteer_activism", label: "Pray Together", desc: "Share & join prayer requests" },
  { id: "give", icon: "favorite", label: "Give", desc: "Tithe, offering, M-Pesa" },
  { id: "community", icon: "groups", label: "Stay Connected", desc: "Announcements & events" },
  { id: "offline", icon: "wifi_off", label: "Works Offline", desc: "Access without internet" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [user, setUser] = useState<User | null>(null);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "bible", "sermons", "prayer", "give", "community",
  ]);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [pushSupported, setPushSupported] = useState(false);

  useEffect(() => {
    setUser(getUser());
    setPushSupported(isPushSupported());

    // If already completed onboarding, redirect to home
    if (typeof window !== "undefined" && localStorage.getItem("aic_onboarding_done")) {
      const u = getUser();
      router.replace(u ? getHomeForRole(u.role) : "/login");
    }
  }, [router]);

  function toggleInterest(id: string) {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  }

  async function handleEnableNotifications() {
    if (!pushSupported) {
      setStep(3);
      return;
    }
    const result = await enablePushNotifications();
    setNotificationsEnabled(result.success);
    setStep(3);
  }

  function handleComplete() {
    localStorage.setItem("aic_onboarding_done", "true");
    const u = getUser();
    router.push(u ? getHomeForRole(u.role) : "/");
  }

  function handleSkip() {
    localStorage.setItem("aic_onboarding_done", "true");
    const u = getUser();
    router.push(u ? getHomeForRole(u.role) : "/");
  }

  const firstName = user?.name?.split(" ")[0] || "there";
  const totalSteps = 4;
  const progress = ((step + 1) / totalSteps) * 100;

  return (
    <main className="min-h-dvh bg-background text-on-background flex flex-col">
      {/* Progress bar */}
      <div className="sticky top-0 z-50 bg-background/90 backdrop-blur-md">
        <div className="h-1 bg-surface-container">
          <div
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="max-w-md mx-auto flex items-center justify-between px-6 py-3">
          <span className="text-xs font-semibold text-on-surface-variant">
            Step {step + 1} of {totalSteps}
          </span>
          {step < 3 && (
            <button
              onClick={handleSkip}
              className="text-xs font-semibold text-on-surface-variant/60 hover:text-on-surface-variant transition-colors"
              type="button"
            >
              Skip
            </button>
          )}
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 flex items-center justify-center px-6 py-8">
        <div className="w-full max-w-md">
          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              STEP 0: WELCOME
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {step === 0 && (
            <div className="text-center animate-fade-in">
              {/* Church icon */}
              <div className="inline-flex items-center justify-center size-20 rounded-[1.5rem] bg-gradient-to-br from-primary to-[#5c1e27] mb-8 shadow-lg shadow-primary/20">
                <svg viewBox="0 0 24 24" className="w-10 h-10 text-on-primary" fill="currentColor">
                  <path d="M12 2L14 8H20L15 12L17 18L12 14L7 18L9 12L4 8H10L12 2Z" />
                </svg>
              </div>

              <h1 className="font-display text-[2rem] font-bold text-on-surface leading-tight mb-3">
                Welcome to<br />
                <span className="text-primary">AIC Church</span>
              </h1>

              <p className="text-[15px] text-on-surface-variant leading-relaxed max-w-xs mx-auto mb-2">
                Hi {firstName}! Let&apos;s set up your experience in under a minute.
              </p>

              {/* Scripture */}
              <div className="mt-6 pl-4 border-l border-tertiary/30 text-left max-w-xs mx-auto">
                <p className="text-xs text-on-surface-variant/50 italic leading-relaxed">
                  &ldquo;For where two or three gather in my name, there am I with
                  them.&rdquo;
                </p>
                <p className="text-[10px] text-on-surface-variant/30 mt-1 font-medium">
                  Matthew 18:20
                </p>
              </div>

              <button
                onClick={() => setStep(1)}
                className="mt-10 w-full bg-primary text-on-primary font-bold text-[15px] py-3.5 rounded-xl transition-all active:scale-[0.98] shadow-lg shadow-primary/15"
                type="button"
              >
                Let&apos;s get started
              </button>
            </div>
          )}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              STEP 1: INTERESTS
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {step === 1 && (
            <div className="animate-fade-in">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center size-14 rounded-2xl bg-tertiary-container mb-5">
                  <span className="material-symbols-outlined text-2xl text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    tune
                  </span>
                </div>
                <h2 className="font-display text-[1.5rem] font-bold text-on-surface leading-tight mb-2">
                  What matters to you?
                </h2>
                <p className="text-sm text-on-surface-variant">
                  Select what you&apos;d like quick access to.
                </p>
              </div>

              <div className="space-y-2 mb-8">
                {INTERESTS.map((interest) => {
                  const selected = selectedInterests.includes(interest.id);
                  return (
                    <button
                      key={interest.id}
                      onClick={() => toggleInterest(interest.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                        selected
                          ? "border-primary bg-primary-container/30"
                          : "border-outline-variant/40 bg-surface hover:border-outline-variant"
                      }`}
                      type="button"
                    >
                      <div className={`size-10 rounded-xl flex items-center justify-center shrink-0 ${
                        selected ? "bg-primary text-on-primary" : "bg-surface-container text-on-surface-variant"
                      }`}>
                        <span className="material-symbols-outlined text-lg" style={selected ? { fontVariationSettings: "'FILL' 1" } : {}}>
                          {interest.icon}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-semibold ${selected ? "text-on-surface" : "text-on-surface"}`}>
                          {interest.label}
                        </p>
                        <p className="text-xs text-on-surface-variant">{interest.desc}</p>
                      </div>
                      <div className={`size-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                        selected ? "border-primary bg-primary" : "border-outline-variant"
                      }`}>
                        {selected && (
                          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-on-primary" fill="currentColor">
                            <path d="M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z" />
                          </svg>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full bg-primary text-on-primary font-bold text-[15px] py-3.5 rounded-xl transition-all active:scale-[0.98]"
                type="button"
                disabled={selectedInterests.length === 0}
              >
                Continue
              </button>
            </div>
          )}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              STEP 2: NOTIFICATIONS
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {step === 2 && (
            <div className="text-center animate-fade-in">
              <div className="inline-flex items-center justify-center size-14 rounded-2xl bg-primary-container mb-5">
                <span className="material-symbols-outlined text-2xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  notifications_active
                </span>
              </div>

              <h2 className="font-display text-[1.5rem] font-bold text-on-surface leading-tight mb-2">
                Stay in the loop
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed max-w-xs mx-auto mb-8">
                Get notified about announcements, events, and prayer requests — even when the app is closed.
              </p>

              {pushSupported ? (
                <button
                  onClick={handleEnableNotifications}
                  className="w-full bg-primary text-on-primary font-bold text-[15px] py-3.5 rounded-xl transition-all active:scale-[0.98] shadow-lg shadow-primary/15"
                  type="button"
                >
                  Enable Notifications
                </button>
              ) : (
                <div className="px-4 py-3 rounded-xl bg-surface-container text-on-surface-variant text-sm">
                  Notifications aren&apos;t supported on this device.
                </div>
              )}

              <button
                onClick={() => setStep(3)}
                className="w-full mt-3 text-sm font-semibold text-on-surface-variant/60 hover:text-on-surface-variant py-3 transition-colors"
                type="button"
              >
                {pushSupported ? "Not now" : "Continue"}
              </button>
            </div>
          )}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              STEP 3: READY
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {step === 3 && (
            <div className="text-center animate-fade-in">
              {/* Success check */}
              <div className="inline-flex items-center justify-center size-16 rounded-full bg-green-50 mb-6">
                <span className="material-symbols-outlined text-3xl text-green-600" style={{ fontVariationSettings: "'FILL' 1" }}>
                  check_circle
                </span>
              </div>

              <h2 className="font-display text-[1.5rem] font-bold text-on-surface leading-tight mb-2">
                You&apos;re all set!
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed max-w-xs mx-auto mb-3">
                Welcome to your church community, {firstName}. Here&apos;s what&apos;s ready for you:
              </p>

              {/* Summary */}
              <div className="text-left space-y-2 my-6 max-w-xs mx-auto">
                {selectedInterests.map((id) => {
                  const interest = INTERESTS.find((i) => i.id === id);
                  if (!interest) return null;
                  return (
                    <div key={id} className="flex items-center gap-3 py-2">
                      <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                        {interest.icon}
                      </span>
                      <span className="text-sm text-on-surface">{interest.label}</span>
                    </div>
                  );
                })}
                {notificationsEnabled && (
                  <div className="flex items-center gap-3 py-2">
                    <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                      notifications_active
                    </span>
                    <span className="text-sm text-on-surface">Push notifications enabled</span>
                  </div>
                )}
              </div>

              {/* Offline note */}
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-tertiary-container/50 text-on-tertiary-container text-xs font-semibold max-w-xs mx-auto mb-8">
                <span className="material-symbols-outlined text-sm">wifi_off</span>
                Your content is cached for offline access
              </div>

              <button
                onClick={handleComplete}
                className="w-full bg-primary text-on-primary font-bold text-[15px] py-3.5 rounded-xl transition-all active:scale-[0.98] shadow-lg shadow-primary/15"
                type="button"
              >
                Enter the app
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}