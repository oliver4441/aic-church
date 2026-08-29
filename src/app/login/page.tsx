"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  setSession,
  findUserByEmail,
  DEMO_PASSWORD,
  ROLE_LABELS,
  type Role,
} from "@/lib/auth";
import { getHomeForRole } from "@/lib/roles";
import { useForm, type FormErrors } from "@/lib/useForm";

type DemoAccount = { name: string; email: string; role: Role };

const DEMO_ACCOUNTS: DemoAccount[] = [
  { name: "Rev. James Mwangi", email: "pastor@aic.local", role: "PASTOR" },
  { name: "Grace Wanjiku", email: "member@aic.local", role: "MEMBER" },
  { name: "Brian Otieno", email: "youth@aic.local", role: "YOUTH" },
  { name: "Linda Akinyi", email: "youth-leader@aic.local", role: "YOUTH_LEADER" },
];

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [demoOpen, setDemoOpen] = useState(false);
  const [showResetHint, setShowResetHint] = useState(false);

  const form = useForm({
    initialValues: { email: "", password: "" },
    validate: (vals) => {
      const errs: FormErrors = {};
      if (!vals.email.trim()) errs.email = "Please enter your email.";
      if (!vals.password.trim()) errs.password = "Please enter your password.";
      return errs;
    },
    onSubmit: async (vals) => {
      setError(null);
      setLoading(true);
      try {
        try {
          const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: vals.email, password: vals.password }),
          });
          if (res.ok) {
            const session = (await res.json()) as { role?: Role };
            if (session?.role) {
              const found = findUserByEmail(vals.email);
              if (found) {
                setSession(found);
                routeFor(found.role);
                return;
              }
            }
          }
        } catch {
          /* offline */
        }
        if (vals.password !== DEMO_PASSWORD) {
          setError("Incorrect password. Try the demo password shown below.");
          return;
        }
        await finishLogin(vals.email);
      } finally {
        setLoading(false);
      }
    },
  });

  function routeFor(role: Role) {
    const onboardingDone =
      typeof window !== "undefined" &&
      localStorage.getItem("aic_onboarding_done");
    if (!onboardingDone) {
      router.push("/onboarding");
    } else {
      router.push(getHomeForRole(role));
    }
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

  function handleDemo(emailValue: string) {
    setDemoOpen(false);
    form.handleChange("email", emailValue);
    form.handleChange("password", DEMO_PASSWORD);
    setLoading(true);
    setTimeout(() => {
      finishLogin(emailValue).finally(() => setLoading(false));
    }, 50);
  }

  return (
    <main className="min-h-dvh flex flex-col lg:grid lg:grid-cols-2">
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          BRAND PANEL
          Matches landing page gradient + cross + gold
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative overflow-hidden flex flex-col justify-between lg:justify-center px-6 py-8 lg:px-16 lg:py-0 min-h-[40vh] lg:min-h-screen">
        {/* Background — same as landing page */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(175deg, #7a2e3a 0%, #5c1e27 40%, #3a0e14 80%, #1c0a0e 100%)",
          }}
        />
        {/* Gold warmth */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 25% 0%, rgba(181,135,46,0.18) 0%, transparent 55%)",
          }}
        />
        {/* SVG cross watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <svg
            viewBox="0 0 200 260"
            className="w-40 lg:w-52 h-auto opacity-[0.04]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="100" y1="20" x2="100" y2="240" className="text-white" />
            <line x1="40" y1="80" x2="160" y2="80" className="text-white" />
          </svg>
        </div>

        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between safe-top">
          <Link href="/" className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="w-7 h-7 text-tertiary" fill="currentColor">
              <path d="M12 2L14 8H20L15 12L17 18L12 14L7 18L9 12L4 8H10L12 2Z" />
            </svg>
            <span className="font-display text-lg font-bold text-on-primary tracking-tight">
              AIC
            </span>
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-on-primary/60 hover:text-on-primary transition-colors"
          >
            Back
          </Link>
        </div>

        {/* Brand content */}
        <div className="relative z-10 mt-8 lg:mt-0 lg:flex lg:flex-col lg:justify-center">
          <div className="flex items-center gap-2.5 mb-5 animate-fade-in">
            <div className="w-6 h-px bg-tertiary/50" />
            <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-tertiary/70">
              African Inland Church
            </span>
          </div>

          <h1
            className="animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="block font-display text-[2rem] lg:text-[2.5rem] font-bold text-on-primary leading-[1.05] tracking-tight">
              Welcome
            </span>
            <span className="block font-display text-[2rem] lg:text-[2.5rem] font-bold text-tertiary leading-[1.05] tracking-tight italic">
              home.
            </span>
          </h1>

          <p
            className="mt-4 text-[15px] text-on-primary/50 max-w-[18rem] leading-relaxed animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Sign in to access your church community, sermons, and prayers.
          </p>

          {/* Scripture */}
          <div
            className="mt-6 pl-4 border-l border-tertiary/30 animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <p className="text-xs text-on-primary/35 italic leading-relaxed">
              &ldquo;I am the good shepherd. I know my sheep and my sheep know
              me.&rdquo;
            </p>
            <p className="text-[10px] text-on-primary/20 mt-1 font-medium">
              John 10:14
            </p>
          </div>
        </div>

        {/* Bottom fade on mobile */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent pointer-events-none lg:hidden" />
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          FORM PANEL
          Clean, warm, focused.
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="flex-1 flex items-center justify-center px-6 py-10 lg:py-12 bg-background">
        <div className="w-full max-w-sm">
          {/* Form header */}
          <div className="mb-8 animate-fade-in" style={{ animationDelay: "0.15s" }}>
            <h2 className="font-display text-[1.65rem] font-bold text-on-background leading-tight">
              Sign in to your account
            </h2>
            <p className="text-sm text-on-surface-variant mt-1.5">
              Enter your church email to continue.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={form.handleSubmit} className="space-y-4" noValidate>
            {/* Email */}
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <label
                htmlFor="email"
                className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-2"
              >
                Email
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant/60 text-lg">
                  mail
                </span>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={form.values.email}
                  onChange={(e) => form.handleChange("email", e.target.value)}
                  onBlur={() => form.handleBlur("email")}
                  placeholder="you@aic-church.org"
                  className="w-full rounded-xl border border-outline-variant/60 bg-surface pl-11 pr-4 py-3.5 text-[15px] text-on-surface placeholder:text-on-surface-variant/40 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              {form.touched.email && form.errors.email && (
                <p className="mt-1.5 text-xs text-error animate-fade-in">
                  {form.errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="animate-fade-in" style={{ animationDelay: "0.25s" }}>
              <label
                htmlFor="password"
                className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-2"
              >
                Password
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant/60 text-lg">
                  lock
                </span>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={form.values.password}
                  onChange={(e) => form.handleChange("password", e.target.value)}
                  onBlur={() => form.handleBlur("password")}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-outline-variant/60 bg-surface pl-11 pr-12 py-3.5 text-[15px] text-on-surface placeholder:text-on-surface-variant/40 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-on-surface-variant/60 hover:text-on-surface-variant transition-colors"
                >
                  <span className="material-symbols-outlined text-lg">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
              {form.touched.password && form.errors.password && (
                <p className="mt-1.5 text-xs text-error animate-fade-in">
                  {form.errors.password}
                </p>
              )}
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-error-container text-on-error-container text-sm animate-fade-in">
                <span className="material-symbols-outlined text-lg">error</span>
                {error}
              </div>
            )}

            {/* Submit */}
            <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 rounded-xl bg-primary text-on-primary font-bold text-[15px] py-3.5 transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-60 disabled:active:scale-100 shadow-lg shadow-primary/15"
              >
                {loading ? (
                  <span className="material-symbols-outlined animate-spin text-lg">
                    progress_activity
                  </span>
                ) : (
                  <>
                    Sign in
                    <svg viewBox="0 0 20 20" className="w-4 h-4" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Forgot password */}
          <div className="mt-4 animate-fade-in" style={{ animationDelay: "0.35s" }}>
            <button
              type="button"
              onClick={() => setShowResetHint((v) => !v)}
              className="text-sm text-on-surface-variant hover:text-primary transition-colors"
            >
              Forgot your password?
            </button>
            {showResetHint && (
              <p className="mt-2 text-xs text-on-surface-variant/70 leading-relaxed animate-fade-in">
                Contact your church administrator to reset your password, or
                try a demo account below.
              </p>
            )}
          </div>

          {/* Divider */}
          <div
            className="my-7 flex items-center gap-3 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <span className="h-px flex-1 bg-outline-variant/50" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant/50">
              or
            </span>
            <span className="h-px flex-1 bg-outline-variant/50" />
          </div>

          {/* Demo accounts */}
          <div className="animate-fade-in" style={{ animationDelay: "0.45s" }}>
            <button
              type="button"
              onClick={() => setDemoOpen(true)}
              className="w-full flex items-center justify-center gap-2.5 rounded-xl border border-outline-variant/50 bg-surface/50 text-on-surface font-semibold text-[15px] py-3.5 transition-all hover:bg-surface hover:border-outline-variant active:scale-[0.98]"
            >
              <span className="material-symbols-outlined text-lg text-on-surface-variant">
                experiment
              </span>
              Explore demo accounts
            </button>
            <p className="text-center text-[11px] text-on-surface-variant/40 mt-3">
              Try the app with a sample role — no account needed.
            </p>
          </div>

          {/* Back to landing */}
          <div
            className="mt-8 text-center animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            <Link
              href="/"
              className="text-sm text-on-surface-variant/60 hover:text-primary transition-colors"
            >
              &larr; Back to home
            </Link>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          DEMO ACCOUNTS BOTTOM SHEET
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {demoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
          onClick={() => setDemoOpen(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

          {/* Sheet */}
          <div
            className="relative w-full max-w-md bg-surface rounded-t-2xl sm:rounded-2xl shadow-2xl animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 sm:hidden">
              <div className="w-10 h-1 rounded-full bg-outline-variant" />
            </div>

            {/* Header */}
            <div className="flex items-start justify-between px-6 pt-5 pb-2">
              <div>
                <h3 className="font-display text-lg font-bold text-on-surface">
                  Try a demo account
                </h3>
                <p className="text-sm text-on-surface-variant mt-0.5">
                  Pick a role to explore the app.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDemoOpen(false)}
                aria-label="Close"
                className="size-8 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant transition-colors"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            {/* Accounts */}
            <div className="px-6 pb-3 pt-2 space-y-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => handleDemo(acc.email)}
                  className="w-full flex items-center gap-4 p-4 rounded-xl border border-outline-variant/40 bg-background hover:border-outline-variant hover:bg-surface transition-all text-left active:scale-[0.98]"
                >
                  <div className="size-11 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold">
                      {acc.name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-on-surface text-sm truncate">
                      {acc.name}
                    </p>
                    <p className="text-xs text-on-surface-variant">
                      {ROLE_LABELS[acc.role]}
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant/40 text-xl">
                    arrow_forward
                  </span>
                </button>
              ))}
            </div>

            {/* Password hint */}
            <div className="px-6 pb-8 pt-2">
              <div className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container text-on-surface-variant text-xs">
                <span className="material-symbols-outlined text-sm">info</span>
                Demo password: <span className="font-bold text-on-surface">{DEMO_PASSWORD}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
