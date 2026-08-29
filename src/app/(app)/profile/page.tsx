"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Icon } from "@/components/ui/Icon";
import { EmptyState } from "@/components/ui/EmptyState";
import { getUser, clearSession, type User } from "@/lib/auth";
import { useForm } from "@/lib/useForm";
import { getOfficeLabel, OFFICES } from "@/lib/offices";
import {
  isPushSupported,
  getNotificationPermission,
  enablePushNotifications,
  disablePushNotifications,
  getCurrentSubscription,
} from "@/lib/notifications";

const AVATAR_COLORS = [
  "bg-primary",
  "bg-secondary",
  "bg-tertiary",
  "bg-error",
  "bg-success",
  "bg-surface-container",
];

const ACTIVITIES = [
  { id: 1, title: "Attended Sunday Service", date: "2026-08-24", icon: "church" },
  { id: 2, title: "Submitted Prayer Request", date: "2026-08-22", icon: "favorite" },
  { id: 3, title: "Registered for Bible Study", date: "2026-08-20", icon: "menu_book" },
  { id: 4, title: "Updated Profile", date: "2026-08-18", icon: "edit" },
];

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");
  const [pushEnabled, setPushEnabled] = useState(false);
  const [pushSupported, setPushSupported] = useState(false);
  const [pushLoading, setPushLoading] = useState(false);
  const [pushStatus, setPushStatus] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"overview" | "activity" | "settings">("overview");
  const [avatarColor, setAvatarColor] = useState(() => localStorage.getItem("aic_avatar_color") || "bg-primary");

  const displayNameForm = useForm({
    initialValues: { displayName: localStorage.getItem("aic_display_name") || "" },
    onSubmit: (values) => {
      localStorage.setItem("aic_display_name", values.displayName as string);
    },
  });

  useEffect(() => {
    setUser(getUser());
    const isDark = document.documentElement.classList.contains("dark");
    setDarkMode(isDark);
    const savedTheme = (localStorage.getItem("aic_theme") as "light" | "dark" | "system") || "system";
    setTheme(savedTheme);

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

  function handleThemeChange(value: "light" | "dark" | "system") {
    setTheme(value);
    if (value === "system") {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
      localStorage.removeItem("aic_theme");
    } else {
      const next = value === "dark";
      setDarkMode(next);
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("aic_theme", value);
    }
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

  const displayName = localStorage.getItem("aic_display_name") || user?.name || "Guest";
  const email = user?.email || "Not signed in";
  const officeLabel = user?.role ? getOfficeLabel(user.role) : null;
  const joinDate = localStorage.getItem("aic_join_date") || new Date().toISOString().split("T")[0];
  const displayJoinDate = new Date(joinDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Profile" icon="person" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6">
        <NeoCard className="p-6 text-center">
          <div className={`size-24 rounded-full mx-auto neo-raised ${avatarColor} text-on-primary-container flex items-center justify-center mb-3`}>
            <span className="text-3xl font-bold font-display">{initials}</span>
          </div>
          <h2 className="text-xl font-bold text-on-surface">{displayName}</h2>
          <p className="text-sm text-on-surface-variant">{email}</p>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
            {officeLabel && (
              <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-xs font-semibold">
                {officeLabel}
              </span>
            )}
            <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-xs font-semibold">
              Main Sanctuary
            </span>
          </div>
          <p className="text-xs text-on-surface-variant mt-2">
            Joined {displayJoinDate}
          </p>
        </NeoCard>

        <div className="flex rounded-2xl bg-surface-container p-1">
          {([
            { key: "overview", label: "Overview" },
            { key: "activity", label: "Activity" },
            { key: "settings", label: "Settings" },
          ] as const).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-colors ${
                activeTab === tab.key
                  ? "bg-primary-container text-primary"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
              type="button"
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "overview" && (
          <div className="animate-page-enter flex flex-col gap-6">
            <div className="grid grid-cols-3 gap-3">
              <NeoCard className="p-4 text-center">
                <Icon name="mic" size="lg" className="text-primary mb-2" />
                <p className="text-2xl font-bold text-on-surface">12</p>
                <p className="text-xs text-on-surface-variant">Sermons</p>
              </NeoCard>
              <NeoCard className="p-4 text-center">
                <Icon name="favorite" size="lg" className="text-primary mb-2" />
                <p className="text-2xl font-bold text-on-surface">5</p>
                <p className="text-xs text-on-surface-variant">Prayers</p>
              </NeoCard>
              <NeoCard className="p-4 text-center">
                <Icon name="event" size="lg" className="text-primary mb-2" />
                <p className="text-2xl font-bold text-on-surface">3</p>
                <p className="text-xs text-on-surface-variant">Events</p>
              </NeoCard>
            </div>

            <section>
              <SectionTitle title="Recent Activity" />
              <div className="flex flex-col gap-2">
                {[
                  { icon: "church", label: "Sunday Service", time: "2 days ago" },
                  { icon: "favorite", label: "Prayer Request", time: "4 days ago" },
                  { icon: "menu_book", label: "Bible Study", time: "1 week ago" },
                ].map((item) => (
                  <NeoCard key={item.label} className="p-4 flex items-center gap-3">
                    <div className="size-10 rounded-full neo-raised flex items-center justify-center text-primary shrink-0">
                      <Icon name={item.icon} size="md" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-semibold text-on-surface block truncate">
                        {item.label}
                      </span>
                      <span className="text-xs text-on-surface-variant">{item.time}</span>
                    </div>
                    <Icon name="chevron_right" size="sm" className="text-on-surface-variant" />
                  </NeoCard>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === "activity" && (
          <div className="animate-page-enter">
            {ACTIVITIES.length === 0 ? (
              <EmptyState
                icon="history"
                title="No activity yet"
                description="Your recent actions will appear here."
              />
            ) : (
              <div className="flex flex-col gap-4">
                {ACTIVITIES.map((activity, index) => (
                  <div key={activity.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="size-10 rounded-full neo-raised bg-primary-container text-on-primary-container flex items-center justify-center">
                        <Icon name={activity.icon} size="md" />
                      </div>
                      {index < ACTIVITIES.length - 1 && (
                        <div className="w-px flex-1 bg-outline mt-2" />
                      )}
                    </div>
                    <div className="flex-1 pb-4">
                      <p className="text-sm font-semibold text-on-surface">{activity.title}</p>
                      <p className="text-xs text-on-surface-variant">
                        {new Date(activity.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "settings" && (
          <div className="animate-page-enter flex flex-col gap-6">
            <section>
              <SectionTitle title="Account Settings" />
              <div className="flex flex-col gap-4">
                <NeoCard className="p-4">
                  <label className="text-sm font-semibold text-on-surface block mb-2">
                    Display Name
                  </label>
                  <form
                    onSubmit={displayNameForm.handleSubmit}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      value={displayNameForm.values.displayName as string}
                      onChange={(e) => displayNameForm.handleChange("displayName", e.target.value)}
                      onBlur={() => displayNameForm.handleBlur("displayName")}
                      className="flex-1 px-4 py-2 rounded-xl bg-surface-container text-on-surface text-sm border border-outline focus:border-primary focus:outline-none"
                      placeholder="Enter display name"
                    />
                    <button
                      type="submit"
                      disabled={displayNameForm.isSubmitting}
                      className="px-4 py-2 rounded-xl bg-primary text-on-primary text-sm font-semibold disabled:opacity-60"
                    >
                      Save
                    </button>
                  </form>
                </NeoCard>

                <NeoCard className="p-4">
                  <label className="text-sm font-semibold text-on-surface block mb-3">
                    Avatar Color
                  </label>
                  <div className="flex gap-3">
                    {AVATAR_COLORS.map((color) => (
                      <button
                        key={color}
                        onClick={() => {
                          setAvatarColor(color);
                          localStorage.setItem("aic_avatar_color", color);
                        }}
                        className={`size-10 rounded-full ${color} border-2 transition-transform ${
                          avatarColor === color ? "border-primary scale-110" : "border-transparent"
                        }`}
                        type="button"
                        aria-label={`Select ${color} avatar`}
                      />
                    ))}
                  </div>
                </NeoCard>

                <NeoCard className="p-4">
                  <label className="text-sm font-semibold text-on-surface block mb-3">
                    Theme
                  </label>
                  <div className="flex rounded-xl bg-surface-container p-1">
                    {([
                      { value: "light", label: "Light" },
                      { value: "dark", label: "Dark" },
                      { value: "system", label: "System" },
                    ] as const).map((option) => (
                      <button
                        key={option.value}
                        onClick={() => handleThemeChange(option.value)}
                        className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${
                          theme === option.value
                            ? "bg-primary-container text-primary"
                            : "text-on-surface-variant hover:text-on-surface"
                        }`}
                        type="button"
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </NeoCard>
              </div>
            </section>

            <section>
              <SectionTitle title="Preferences" />
              <div className="flex flex-col gap-2">
                {pushSupported && (
                  <NeoCard className="p-4 flex items-center gap-3">
                    <div className="size-10 rounded-full neo-raised flex items-center justify-center text-primary shrink-0">
                      <Icon name="notifications_active" size="md" />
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
                      <Icon name="notifications_off" size="md" />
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

                <NeoCard className="p-4 flex items-center gap-3">
                  <div className="size-10 rounded-full neo-raised flex items-center justify-center text-primary shrink-0">
                    <Icon name={darkMode ? "dark_mode" : "light_mode"} size="md" />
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
              </div>
            </section>

            <section>
              <button
                onClick={handleSignOut}
                className="w-full p-4 rounded-2xl neo-raised neo-interactive flex items-center gap-3 text-error"
              >
                <div className="size-10 rounded-full bg-error-container flex items-center justify-center text-on-error-container shrink-0">
                  <Icon name="logout" size="md" />
                </div>
                <span className="flex-1 text-sm font-semibold text-left">
                  Sign out
                </span>
                <Icon name="chevron_right" size="md" className="text-on-surface-variant" />
              </button>
            </section>
          </div>
        )}

        <p className="text-center text-xs text-on-surface-variant/60 pb-4">
          AIC Church v1.0 &mdash; African Inland Church
        </p>
      </div>
    </main>
  );
}
