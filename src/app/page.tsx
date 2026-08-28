import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-background text-on-background pb-24">
      <section className="flex-1 flex flex-col items-center justify-center px-8 pt-16 pb-12 text-center">
        <div className="size-20 rounded-3xl bg-primary flex items-center justify-center mb-6 shadow-lg">
          <span className="material-symbols-outlined text-on-primary text-[44px]">
            church
          </span>
        </div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-3">
          African Inland Church
        </p>
        <h1 className="text-4xl font-bold text-on-background mb-3 leading-tight">
          AIC Church
        </h1>
        <p className="text-base text-on-surface-variant max-w-xs leading-relaxed">
          Carry your church with you. Sermons, prayers, community, and more —
          wherever you go.
        </p>
      </section>

      <section className="px-6 space-y-3 mb-8">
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
      </section>

      <section className="px-6 pb-8">
        <Link
          href="/login"
          className="block w-full text-center bg-primary text-on-primary font-semibold text-base py-4 rounded-full transition-opacity hover:opacity-90"
        >
          Sign in
        </Link>
        <p className="text-center text-xs text-on-surface-variant mt-4">
          New here?{" "}
          <Link href="/login" className="text-primary font-semibold">
            Create an account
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
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface-container">
      <div className="size-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
        <span className="material-symbols-outlined">{icon}</span>
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-base font-semibold text-on-surface">{title}</span>
        <span className="text-sm text-on-surface-variant">{subtitle}</span>
      </div>
    </div>
  );
}
