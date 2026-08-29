import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-dvh bg-background text-on-background overflow-x-hidden">
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative min-h-dvh flex flex-col justify-end overflow-hidden">
        {/* Layered background */}
        <div className="absolute inset-0">
          {/* Base warm gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(165deg, #7a2e3a 0%, #5c1e27 35%, #3a0e14 70%, #1a080b 100%)",
            }}
          />
          {/* Gold light leak */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(80% 50% at 20% 0%, rgba(181,135,46,0.25), transparent 60%)",
            }}
          />
          {/* Warm haze bottom */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 60% at 80% 100%, rgba(122,46,58,0.4), transparent 50%)",
            }}
          />
          {/* Grain texture overlay */}
          <div
            className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              backgroundSize: "128px 128px",
            }}
          />
          {/* Faint church watermark */}
          <span
            className="absolute -bottom-20 -right-10 text-[28rem] leading-none text-white/[0.03] select-none"
            style={{
              fontFamily: "Material Symbols Outlined",
              fontVariationSettings: "'FILL' 1",
            }}
          >
            church
          </span>
        </div>

        {/* Top nav bar */}
        <div className="relative z-10 flex items-center justify-between px-6 pt-6 pb-4 safe-top">
          <div className="flex items-center gap-2.5">
            <span
              className="material-symbols-outlined text-on-primary/90 text-2xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              church
            </span>
            <span className="font-display text-lg font-semibold text-on-primary">
              AIC
            </span>
          </div>
          <Link
            href="/login"
            className="text-sm font-medium text-on-primary/80 hover:text-on-primary transition-colors"
          >
            Sign in
          </Link>
        </div>

        {/* Hero content */}
        <div className="relative z-10 px-6 pb-12 pt-16">
          {/* Overline */}
          <div className="flex items-center gap-3 mb-6 stagger-children">
            <div className="h-px w-8 bg-tertiary/60" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-tertiary/80">
              African Inland Church
            </span>
          </div>

          {/* Main headline */}
          <h1 className="stagger-children">
            <span className="block font-display text-[clamp(2.5rem,8vw,4.5rem)] font-bold text-on-primary leading-[0.95] tracking-tight">
              Walking
            </span>
            <span className="block font-display text-[clamp(2.5rem,8vw,4.5rem)] font-bold text-on-primary leading-[0.95] tracking-tight">
              together
            </span>
            <span className="block font-display text-[clamp(2.5rem,8vw,4.5rem)] font-bold text-tertiary leading-[0.95] tracking-tight italic">
              in faith.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-8 text-base text-on-primary/70 max-w-xs leading-relaxed stagger-children">
            Sermons, prayers, community, and the Word&mdash;carried with you
            wherever life leads.
          </p>

          {/* Scripture */}
          <div className="mt-8 border-l-2 border-tertiary/40 pl-5 stagger-children">
            <p className="font-display italic text-sm text-on-primary/50 leading-relaxed">
              &ldquo;For where two or three gather in my name, I am there with
              them.&rdquo;
            </p>
            <p className="text-xs text-on-primary/30 mt-1.5 font-medium">
              Matthew 18:20
            </p>
          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-col gap-3 stagger-children">
            <Link
              href="/login"
              className="group flex items-center justify-center gap-3 w-full bg-on-primary text-primary font-bold text-base py-4 rounded-2xl transition-all hover:bg-white active:scale-[0.98] shadow-2xl shadow-black/20"
            >
              Get Started
              <span className="material-symbols-outlined text-xl transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </Link>
            <Link
              href="/login"
              className="flex items-center justify-center gap-2 w-full text-on-primary/60 font-medium text-sm py-3 hover:text-on-primary/80 transition-colors"
            >
              Already have an account?
              <span className="text-tertiary underline underline-offset-2">
                Sign in
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════ FEATURES ═══════════════ */}
      <section className="relative px-6 py-20">
        {/* Section header */}
        <div className="max-w-2xl mx-auto mb-14">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-primary/30" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/60">
              Everything you need
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold text-on-background leading-tight">
            Your church, in your
            <br />
            <span className="text-primary">pocket.</span>
          </h2>
        </div>

        {/* Feature cards — asymmetric grid */}
        <div className="max-w-2xl mx-auto grid grid-cols-2 gap-4 stagger-children">
          {/* Large card */}
          <FeatureCard
            icon="menu_book"
            title="Bible"
            subtitle="48 books, chapter browser, verse sharing"
            className="col-span-2"
            accent="primary"
          />
          {/* Medium cards */}
          <FeatureCard
            icon="play_circle"
            title="Sermons"
            subtitle="Listen, take notes, share"
            accent="tertiary"
          />
          <FeatureCard
            icon="volunteer_activism"
            title="Prayer"
            subtitle="Request & pray for others"
            accent="secondary"
          />
          {/* Medium cards */}
          <FeatureCard
            icon="favorite"
            title="Give"
            subtitle="Tithe, offering, M-Pesa"
            accent="tertiary"
          />
          <FeatureCard
            icon="groups"
            title="Community"
            subtitle="Members, events, chat"
            accent="primary"
          />
          {/* Full width */}
          <FeatureCard
            icon="wifi_off"
            title="Works Offline"
            subtitle="Access content without internet. Your faith doesn&apos;t need Wi-Fi."
            className="col-span-2"
            accent="secondary"
            variant="wide"
          />
        </div>
      </section>

      {/* ═══════════════ SCRIPTURE BANNER ═══════════════ */}
      <section className="relative px-6 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-primary" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <span
            className="material-symbols-outlined text-on-primary/20 text-6xl mb-6 block"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            format_quote
          </span>
          <blockquote className="font-display text-2xl md:text-3xl font-semibold text-on-primary leading-snug italic">
            &ldquo;For I know the plans I have for you, declares the Lord,
            plans to prosper you and not to harm you, plans to give you hope
            and a future.&rdquo;
          </blockquote>
          <p className="mt-6 text-on-primary/60 text-sm font-medium">
            Jeremiah 29:11
          </p>
        </div>
      </section>

      {/* ═══════════════ HOW IT WORKS ═══════════════ */}
      <section className="px-6 py-20">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-primary/30" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/60">
              Simple &amp; fast
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold text-on-background leading-tight mb-14">
            Ready in three
            <br />
            <span className="text-primary">steps.</span>
          </h2>

          <div className="space-y-10 stagger-children">
            <Step
              number="01"
              title="Download & install"
              description="Add AIC Church to your home screen. Works like a native app."
              icon="download"
            />
            <Step
              number="02"
              title="Sign in"
              description="Use your church email or explore with a demo account."
              icon="login"
            />
            <Step
              number="03"
              title="Stay connected"
              description="Read the Bible, listen to sermons, give, and pray with your community."
              icon="favorite"
            />
          </div>
        </div>
      </section>

      {/* ═══════════════ FINAL CTA ═══════════════ */}
      <section className="relative px-6 py-20 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, var(--background) 0%, var(--surface-container) 100%)",
          }}
        />
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-container text-on-primary-container text-xs font-semibold mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Free for all church members
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-on-background leading-tight mb-4">
            Begin your journey
            <br />
            <span className="text-primary">today.</span>
          </h2>
          <p className="text-on-surface-variant text-base mb-10 max-w-sm mx-auto">
            Join thousands of AIC members staying connected through faith,
            prayer, and community.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-3 bg-primary text-on-primary font-bold text-base px-10 py-4 rounded-2xl transition-all hover:brightness-110 active:scale-[0.98] shadow-xl shadow-primary/20"
          >
            Get Started
            <span className="material-symbols-outlined text-xl">
              arrow_forward
            </span>
          </Link>
          <p className="mt-6 text-xs text-on-surface-variant/50">
            © 2026 African Inland Church
          </p>
        </div>
      </section>
    </main>
  );
}

/* ─── Feature Card ─────────────────────────────────────────── */

function FeatureCard({
  icon,
  title,
  subtitle,
  className = "",
  accent = "primary",
  variant = "default",
}: {
  icon: string;
  title: string;
  subtitle: string;
  className?: string;
  accent?: "primary" | "secondary" | "tertiary";
  variant?: "default" | "wide";
}) {
  const accentColors = {
    primary: {
      bg: "bg-primary-container",
      text: "text-on-primary-container",
      icon: "text-primary",
    },
    secondary: {
      bg: "bg-secondary-container",
      text: "text-on-secondary-container",
      icon: "text-secondary",
    },
    tertiary: {
      bg: "bg-tertiary-container",
      text: "text-on-tertiary-container",
      icon: "text-tertiary",
    },
  };

  const colors = accentColors[accent];

  return (
    <div
      className={`group rounded-2xl bg-surface border border-outline-variant/40 p-5 transition-all hover:shadow-lg hover:shadow-primary/5 hover:border-outline-variant hover:-translate-y-0.5 ${className}`}
    >
      <div
        className={`size-11 rounded-xl ${colors.bg} ${colors.text} flex items-center justify-center mb-4 transition-transform group-hover:scale-105`}
      >
        <span
          className={`material-symbols-outlined text-xl ${colors.icon}`}
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          {icon}
        </span>
      </div>
      <h3 className="font-display text-lg font-bold text-on-surface mb-1">
        {title}
      </h3>
      <p
        className={`text-sm text-on-surface-variant leading-relaxed ${variant === "wide" ? "max-w-md" : ""}`}
      >
        {subtitle}
      </p>
    </div>
  );
}

/* ─── Step ─────────────────────────────────────────────────── */

function Step({
  number,
  title,
  description,
  icon,
}: {
  number: string;
  title: string;
  description: string;
  icon: string;
}) {
  return (
    <div className="flex items-start gap-6">
      <div className="flex flex-col items-center shrink-0">
        <div className="size-14 rounded-2xl bg-primary-container flex items-center justify-center">
          <span className="material-symbols-outlined text-primary text-xl">
            {icon}
          </span>
        </div>
        <div className="w-px flex-1 bg-outline-variant mt-3 min-h-[2rem]" />
      </div>
      <div className="pt-1">
        <span className="text-xs font-bold text-primary/50 tracking-widest">
          {number}
        </span>
        <h3 className="font-display text-lg font-bold text-on-surface mt-1">
          {title}
        </h3>
        <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}