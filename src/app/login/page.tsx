"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  setSession,
  findUserByEmail,
  DEMO_PASSWORD,
  ROLE_LABELS,
  type Role,
} from "@/lib/auth";
import { getHomeForRole } from "@/lib/roles";

type DemoAccount = { name: string; email: string; role: Role };

const DEMO_ACCOUNTS: DemoAccount[] = [
  { name: "Rev. James Mwangi", email: "pastor@aic.local", role: "PASTOR" },
  { name: "Grace Wanjiku", email: "member@aic.local", role: "MEMBER" },
  { name: "Brian Otieno", email: "youth@aic.local", role: "YOUTH" },
  { name: "Linda Akinyi", email: "youth-leader@aic.local", role: "YOUTH_LEADER" },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [demoOpen, setDemoOpen] = useState(false);
  const [showResetHint, setShowResetHint] = useState(false);

  function routeFor(role: Role) {
    router.push(getHomeForRole(role));
  }

  async function finishLogin(emailValue: string) {
    const user = findUserByEmail(emailValue);
    if (!user) {
      setError("We couldn't find an account with that email.");
      return;
    }
    setSession(user);
    routeFor(user.role);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }
    setLoading(true);
    try {
      // Try the real API first; fall back to the local mock so the demo
      // works offline / without a backend.
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        if (res.ok) {
          const session = (await res.json()) as { role?: Role };
          if (session?.role) {
            const found = findUserByEmail(email);
            if (found) {
              setSession(found);
              routeFor(found.role);
              return;
            }
          }
        }
      } catch {
        /* offline — fall through to mock */
      }

      // Mock authentication (demo). Password is shared across demo accounts.
      if (password !== DEMO_PASSWORD) {
        setError("Incorrect password. Try the demo password shown below.");
        return;
      }
      await finishLogin(email);
    } finally {
      setLoading(false);
    }
  }

  function handleDemo(emailValue: string) {
    setDemoOpen(false);
    setLoading(true);
    setEmail(emailValue);
    setPassword(DEMO_PASSWORD);
    // brief tick so the modal closes before navigating
    setTimeout(() => {
      finishLogin(emailValue).finally(() => setLoading(false));
    }, 50);
  }

  return (
    <main className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2">
      {/* ───────────── Brand panel ───────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-[#5c1e27] text-on-primary flex flex-col justify-center px-8 lg:px-16 py-12 lg:py-20">
        {/* subtle imagery: gold glow + faint church watermark */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 0% 0%, rgba(181,135,46,0.20), transparent 55%)",
          }}
        />
        <span
          className="material-symbols-outlined pointer-events-none absolute -bottom-16 -right-12 text-[18rem] leading-none text-on-primary/5 select-none"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          church
        </span>

        <div className="relative z-10 max-w-md">
          <div className="flex items-center gap-3 mb-10">
            <span
              className="material-symbols-outlined text-4xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              church
            </span>
            <div className="leading-tight">
              <p className="font-display text-2xl font-semibold">AIC Church</p>
              <p className="text-sm text-on-primary/70">African Inland Church</p>
            </div>
          </div>

          <h2 className="font-display text-3xl lg:text-4xl leading-[1.15] font-semibold">
            Walking together in faith, family &amp; service.
          </h2>

          <p className="mt-6 font-display italic text-on-primary/85 text-lg">
            &ldquo;For where two or three gather in my name, I am there with
            them.&rdquo;
          </p>
          <p className="text-on-primary/60 text-sm mt-1">— Matthew 18:20</p>
        </div>

        <p className="relative z-10 mt-12 text-xs text-on-primary/60">
          © 2026 African Inland Church
        </p>
      </section>

      {/* ───────────── Form panel ───────────── */}
      <section className="flex items-center justify-center px-6 py-12 bg-background">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-3xl font-semibold">Welcome back</h1>
          <p className="mt-2 text-on-surface-variant">
            Sign in to continue with your church community.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-on-surface mb-1.5"
              >
                Email
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  mail
                </span>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-xl border border-outline-variant bg-surface pl-11 pr-4 py-3 text-on-surface placeholder:text-on-surface-variant/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-on-surface mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  lock
                </span>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-outline-variant bg-surface pl-11 pr-11 py-3 text-on-surface placeholder:text-on-surface-variant/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-on-surface-variant hover:bg-surface-container transition"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm text-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-medium text-on-primary transition hover:brightness-110 active:brightness-95 disabled:opacity-60"
            >
              {loading ? (
                <span className="material-symbols-outlined animate-spin text-[20px]">
                  progress_activity
                </span>
              ) : (
                <>
                  Sign in
                  <span className="material-symbols-outlined text-[20px]">
                    arrow_forward
                  </span>
                </>
              )}
            </button>
          </form>

          <div className="mt-4 text-right">
            <button
              type="button"
              onClick={() => setShowResetHint((v) => !v)}
              className="text-sm text-primary hover:underline"
            >
              Forgot your password?
            </button>
            {showResetHint && (
              <p className="mt-2 text-left text-xs text-on-surface-variant">
                Contact your church administrator to reset your password.
              </p>
            )}
          </div>

          <div className="my-6 flex items-center gap-3 text-on-surface-variant">
            <span className="h-px flex-1 bg-outline-variant" />
            <span className="text-xs uppercase tracking-wide">or</span>
            <span className="h-px flex-1 bg-outline-variant" />
          </div>

          <button
            type="button"
            onClick={() => setDemoOpen(true)}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-outline-variant bg-surface px-4 py-3 font-medium text-on-surface transition hover:bg-surface-container"
          >
            <span className="material-symbols-outlined text-[20px]">
              experiment
            </span>
            Explore demo accounts
          </button>
        </div>
      </section>

      {/* ───────────── Demo modal ───────────── */}
      {demoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setDemoOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-surface p-6 shadow-xl border border-outline-variant"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display text-xl font-semibold">
                  Try a demo account
                </h3>
                <p className="text-sm text-on-surface-variant mt-1">
                  Pick a role to explore the app.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDemoOpen(false)}
                aria-label="Close"
                className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container transition"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="mt-5 space-y-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <div
                  key={acc.email}
                  className="flex items-center justify-between gap-3 rounded-xl border border-outline-variant bg-background px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-on-surface truncate">
                      {acc.name}
                    </p>
                    <p className="text-xs text-on-surface-variant">
                      {ROLE_LABELS[acc.role]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDemo(acc.email)}
                    className="shrink-0 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-on-primary transition hover:brightness-110"
                  >
                    Use account
                  </button>
                </div>
              ))}
            </div>

            <p className="mt-4 text-center text-xs text-on-surface-variant">
              Demo password: <span className="font-medium">{DEMO_PASSWORD}</span>
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
