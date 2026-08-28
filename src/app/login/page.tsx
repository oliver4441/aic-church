"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MOCK_USERS, DEMO_PASSWORD, ROLE_LABELS, setSession, findUserByEmail, getUserByRole } from "@/lib/auth";
import { getHomeForRole } from "@/lib/roles";
import type { Role } from "@/lib/auth";

const ROLE_OPTIONS: Role[] = [
  "MEMBER",
  "PASTOR",
  "YOUTH",
  "YOUTH_LEADER",
  "WOMENS_MINISTRY",
  "SUNDAY_SCHOOL",
  "TREASURY",
  "ADMIN",
];

export default function Login() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<Role>("MEMBER");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Pre-fill demo creds when role changes
  useEffect(() => {
    const user = getUserByRole(selectedRole);
    if (user) {
      setEmail(user.email);
      setPassword(DEMO_PASSWORD);
      setError("");
    }
  }, [selectedRole]);

  // Initial pre-fill
  useEffect(() => {
    const user = getUserByRole("MEMBER");
    if (user) setEmail(user.email);
  }, []);

  const handleSignIn = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role: selectedRole }),
      });
      const data = await res.json();
      if (data.user) {
        const user = { ...data.user, avatar: "" };
        setSession(user as never);
        if (typeof window !== "undefined") {
          window.dispatchEvent(new Event("aic:auth-change"));
        }
        const home = getHomeForRole(user.role as Role);
        router.push(home);
      } else {
        // Fallback to mock
        const user = findUserByEmail(email);
        if (!user) {
          setError("Sign in failed. Try a demo account below.");
          return;
        }
        setSession(user);
        if (typeof window !== "undefined") {
          window.dispatchEvent(new Event("aic:auth-change"));
        }
        const home = getHomeForRole(user.role);
        router.push(home);
      }
    } catch {
      const user = findUserByEmail(email);
      if (!user) {
        setError("Offline and no matching demo account. Try offline mode with mock creds.");
        return;
      }
      setSession(user);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("aic:auth-change"));
      }
      const home = getHomeForRole(user.role);
      router.push(home);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-background text-on-background pb-24">
      <section className="flex-1 flex flex-col px-6 pt-12 max-w-md mx-auto w-full">
        <Link
          href="/"
          className="size-10 rounded-full bg-surface-container flex items-center justify-center mb-8 self-start"
          aria-label="Back"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>

        <h1 className="text-3xl font-bold text-on-background mb-2">Welcome back</h1>
        <p className="text-base text-on-surface-variant mb-6">Sign in to continue with AIC Church.</p>

        {/* Role selector — pill chips */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant mb-2 px-1">Select demo role</p>
          <div className="flex flex-wrap gap-2">
            {ROLE_OPTIONS.map((role) => {
              const active = selectedRole === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors ${
                    active
                      ? "bg-primary text-on-primary border-primary"
                      : "bg-surface-container text-on-surface-variant border-outline-variant hover:border-outline"
                  }`}
                >
                  {ROLE_LABELS[role]}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-on-surface-variant mt-2 px-1">
            Tap a role to pre-fill demo credentials. Password is always <span className="font-mono font-semibold text-on-surface">{DEMO_PASSWORD}</span>
          </p>
        </div>

        <div className="space-y-4">
          <Field
            label="Email"
            type="email"
            placeholder="you@example.com"
            icon="mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
          <Field
            label="Password"
            type="password"
            placeholder="Enter demo password"
            icon="lock"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />

          {error && (
            <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-error-container text-on-error-container text-sm">
              <span className="material-symbols-outlined text-[18px]">error</span>
              <span>{error}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleSignIn}
            disabled={loading}
            className="w-full bg-primary text-on-primary font-semibold text-base py-4 rounded-full mt-2 disabled:opacity-60 transition-opacity hover:opacity-90 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="size-4 rounded-full border-2 border-on-primary border-t-transparent animate-spin" aria-hidden />
                Signing in…
              </>
            ) : (
              "Sign in"
            )}
          </button>

          <div className="rounded-2xl bg-surface-container p-4 flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">Demo accounts</span>
            <span className="text-xs text-on-surface-variant leading-relaxed">
              All demo accounts use password <span className="font-mono font-semibold text-on-surface">{DEMO_PASSWORD}</span>. Select a role chip above to auto-fill.
            </span>
          </div>
        </div>

        <p className="text-center text-sm text-on-surface-variant mt-8">
          Forgot password? <span className="text-primary font-semibold">Reset</span>
        </p>

        {/* Quick demo list */}
        <div className="mt-6 border-t border-outline-variant pt-4">
          <p className="text-xs font-semibold text-on-surface-variant mb-2">Quick fill</p>
          <div className="space-y-1.5">
            {MOCK_USERS.slice(0, 4).map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  setSelectedRole(u.role);
                  setEmail(u.email);
                  setPassword(DEMO_PASSWORD);
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-left"
              >
                <span className="flex items-center gap-2.5">
                  <span className="size-7 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-xs font-bold">
                    {u.avatar}
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-xs font-semibold text-on-surface">{u.name}</span>
                    <span className="text-[11px] text-on-surface-variant">{u.email}</span>
                  </span>
                </span>
                <span className="text-[11px] font-semibold px-2 py-1 rounded-full bg-primary-container text-on-primary-container">
                  {ROLE_LABELS[u.role]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function Field({
  label,
  icon,
  ...rest
}: {
  label: string;
  icon: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-on-surface px-1">{label}</span>
      <div className="flex items-center gap-3 bg-surface-container rounded-2xl px-4 py-3.5">
        <span className="material-symbols-outlined text-on-surface-variant">{icon}</span>
        <input {...rest} className="flex-1 bg-transparent text-on-surface text-base outline-none placeholder:text-on-surface-variant" />
      </div>
    </label>
  );
}
