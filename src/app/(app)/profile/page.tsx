"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getUser, clearSession, type User, ROLE_LABELS, type Role } from "@/lib/auth";
import {
  isPushSupported,
  getNotificationPermission,
  enablePushNotifications,
  disablePushNotifications,
  getCurrentSubscription,
} from "@/lib/notifications";

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [pushEnabled, setPushEnabled] = useState(false);
  const [pushSupported, setPushSupported] = useState(false);
  const [pushLoading, setPushLoading] = useState(false);
  const [pushStatus, setPushStatus] = useState<string>("");

  useEffect(() => {
    setUser(getUser());
    setDarkMode(document.documentElement.classList.contains("dark"));

    // Check push notification status
    setPushSupported(isPushSupported());
    checkPushStatus();
  }, []);

  async function checkPushStatus() {
    if (!isPushSupported()) return;
    const perm = await getNotificationPermission();
    const sub = await getCurrentSubscription();
    setPushEnabled(perm === "granted" && !!sub);
    if (perm === "denied") {
      setPushStatus("Blocked by browser");
    } else if (perm === "default") {
      setPushStatus("Not enabled");
    } else if (sub) {
      setPushStatus("Active");
    } else {
      setPushStatus("Permission granted, not subscribed");
    }
  }

  async function handlePushToggle() {
    if (pushLoading) return;
    setPushLoading(true);

    try {
      if (pushEnabled) {
        await disablePushNotifications();
        setPushEnabled(false);
        setPushStatus("Disabled");
      } else {
        const result = await enablePushNotifications();
        if (result.success) {
          setPushEnabled(true);
          setPushStatus("Active");
        } else {
          const perm = await getNotificationPermission();
          if (perm === "denied") {
            setPushStatus("Blocked by browser — enable in settings");
          } else {
            setPushStatus("Failed to subscribe");
          }
        }
      }
    } finally {
      setPushLoading(false);
    }
  }

  function handleDarkModeToggle() {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("aic_theme", next ? "dark" : "light");
  }

  function handleSignOut() {
    clearSession();
    router.push("/login");
  }

  const initials =
    user?.avatar ||
    user?.name
      ?.split(" ")
      .map((p) => p[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() ||
    "AU";

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Profile" icon="person" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6">
        <NeoCard className="p-6 text-center">
          <div className="size-24 rounded-full mx-auto neo-raised bg-primary-container text-on-primary-container flex items-center justify-center mb-3">
            <span className="text-3xl font-bold font-display">{initials}</span>
          </div>
          <h2 className="text-xl font-bold text-on-surface">
            {user?.name || "Guest"}
          </h2>
          <p className="text-sm text-on-surface-variant">
            {user?.email || "Not signed in"}
          </p>
          {user?.role && (
            <p className="text-xs text-primary font-semibold mt-1">
              {ROLE_LABELS[user.role as Role] || user.role}
            </p>
          )}
        </NeoCard>

        <section>
          <SectionTitle title="Preferences" />
          <div className="flex flex-col gap-2">
            {/* Push notifications toggle */}
            {pushSupported && (
              <NeoCard className="p-4 flex items-center gap-3">
                <div className="size-10 rounded-full neo-raised flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-lg">
                    notifications_active
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-sm font-semibold text-on-surface">
                    Push Notifications
                  </span>
                  <p className="text-xs text-on-surface-variant truncate">
                    {pushStatus}
                  </p>
                </div>
                <button
                  onClick={handlePushToggle}
                  disabled={pushLoading}
                  className={`relative w-12 h-7 rounded-full transition-colors ${
                    pushEnabled ? "bg-primary" : "bg-surface-container-highest"
                  } ${pushLoading ? "opacity-60" : ""}`}
                  type="button"
                  aria-label="Toggle push notifications"
                >
                  <span
                    className={`absolute top-0.5 size-6 rounded-full bg-on-primary transition-transform shadow ${
                      pushEnabled ? "translate-x-5" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </NeoCard>
            )}

            {!pushSupported && (
              <NeoCard className="p-4 flex items-center gap-3">
                <div className="size-10 rounded-full neo-raised flex items-center justify-center text-on-surface-variant shrink-0">
                  <span className="material-symbols-outlined text-lg">
                    notifications_off
                  </span>
                </div>
                <div className="flex-1">
                  <span className="text-sm font-semibold text-on-surface">
                    Push Notifications
                  </span>
                  <p className="text-xs text-on-surface-variant">
                    Not supported on this device
                  </p>
                </div>
              </NeoCard>
            )}

            {/* Dark mode toggle */}
            <NeoCard className="p-4 flex items-center gap-3">
              <div className="size-10 rounded-full neo-raised flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-lg">
                  {darkMode ? "dark_mode" : "light_mode"}
                </span>
              </div>
              <div className="flex-1">
                <span className="text-sm font-semibold text-on-surface">
                  {darkMode ? "Dark Mode" : "Light Mode"}
                </span>
                <p className="text-xs text-on-surface-variant">Toggle theme</p>
              </div>
              <button
                onClick={handleDarkModeToggle}
                className={`relative w-12 h-7 rounded-full transition-colors ${
                  darkMode ? "bg-primary" : "bg-surface-container-highest"
                }`}
                type="button"
                aria-label="Toggle dark mode"
              >
                <span
                  className={`absolute top-0.5 size-6 rounded-full bg-on-primary transition-transform shadow ${
                    darkMode ? "translate-x-5" : "translate-x-0.5"
                  }`}
                />
              </button>
            </NeoCard>

            {[
              { icon: "lock", label: "Privacy & Security" },
              { icon: "language", label: "Language" },
              { icon: "help", label: "Help & Support" },
              { icon: "info", label: "About AIC Church" },
            ].map((item) => (
              <NeoCard key={item.label} className="p-4 flex items-center gap-3">
                <div className="size-10 rounded-full neo-raised flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-lg">
                    {item.icon}
                  </span>
                </div>
                <span className="flex-1 text-sm font-semibold text-on-surface">
                  {item.label}
                </span>
                <span className="material-symbols-outlined text-on-surface-variant text-lg">
                  chevron_right
                </span>
              </NeoCard>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Account" />
          <button
            onClick={handleSignOut}
            className="w-full p-4 rounded-2xl neo-raised neo-interactive flex items-center gap-3 text-error"
          >
            <div className="size-10 rounded-full bg-error-container flex items-center justify-center text-on-error-container shrink-0">
              <span className="material-symbols-outlined text-lg">logout</span>
            </div>
            <span className="flex-1 text-sm font-semibold text-left">
              Sign out
            </span>
            <span className="material-symbols-outlined text-on-surface-variant text-lg">
              chevron_right
            </span>
          </button>
        </section>

        <p className="text-center text-xs text-on-surface-variant/60 pb-4">
          AIC Church v1.0 &mdash; African Inland Church
        </p>
      </div>
    </main>
  );
}