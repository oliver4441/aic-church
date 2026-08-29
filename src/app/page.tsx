import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-dvh flex flex-col bg-background text-on-background overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative flex-1 flex flex-col items-center justify-center px-6 pt-20 pb-12 text-center">
        {/* Background glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 80% at 50% -10%, rgba(122,46,58,0.10), transparent 60%), radial-gradient(100% 60% at 80% 100%, rgba(181,135,46,0.06), transparent 50%)",
          }}
        />

        {/* Large watermark cross */}
        <span
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[22rem] leading-none text-primary/[0.03] select-none"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          church
        </span>

        <div className="relative z-10 flex flex-col items-center">
          <div className="size-24 rounded-[2rem] bg-gradient-to-br from-primary to-[#5c1e27] flex items-center justify-center mb-8 shadow-lg">
            <span
              className="material-symbols-outlined text-on-primary text-[52px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              church
            </span>
          </div>

          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary mb-3">
            African Inland Church
          </p>

          <h1 className="font-display text-5xl font-bold text-on-background mb-4 leading-tight tracking-tight">
            AIC Church
          </h1>

          <p className="text-base text-on-surface-variant max-w-sm leading-relaxed mb-2">
            Carry your church with you. Sermons, prayers, community, and
            more&mdash;wherever you go.
          </p>

          <p className="text-xs text-on-surface-variant/60 italic mt-2">
            &ldquo;For where two or three gather in my name, I am there with
            them.&rdquo; &mdash; Matthew 18:20
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 space-y-3 mb-8 relative z-10">
        <FeatureRow
          icon="menu_book"
          title="Read the Bible"
          subtitle="Multiple translations, daily reading plans"
        />
        <FeatureRow
          icon="play_circle"
          title="Watch Sermons"
          subtitle="Catch up on every message, anytime"
        />
        <FeatureRow
          icon="groups"
          title="Stay Connected"
          subtitle="Announcements, prayer requests, community"
        />
        <FeatureRow
          icon="wifi_off"
          title="Works Offline"
          subtitle="Access content without an internet connection"
        />
      </section>

      {/* CTA */}
      <section className="px-6 pb-10 relative z-10">
        <Link
          href="/login"
          className="flex items-center justify-center gap-2 w-full bg-primary text-on-primary font-semibold text-base py-4 rounded-full transition-opacity hover:opacity-90 active:opacity-80 shadow-lg"
        >
          Get Started
          <span className="material-symbols-outlined text-xl">arrow_forward</span>
        </Link>
        <p className="text-center text-xs text-on-surface-variant mt-4">
          Already have an account?{" "}
          <Link href="/login" className="text-primary font-semibold">
            Sign in
          </Link>
        </p>
      </section>
    </main>
  );
}

function FeatureRow({
  icon,
  title,
  subtitle,
}: {
  icon: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface-container border border-outline-variant/50">
      <div className="size-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
        <span className="material-symbols-outlined text-xl">{icon}</span>
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-base font-semibold text-on-surface">{title}</span>
        <span className="text-sm text-on-surface-variant">{subtitle}</span>
      </div>
    </div>
  );
}