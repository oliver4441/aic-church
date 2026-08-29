"use client";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Icon } from "@/components/ui/Icon";

const MODULES = [
  { href: "/(app)/dashboard/pastor", icon: "church", label: "Pastor", desc: "Dashboard" },
  { href: "/(app)/dashboard/pastor/attendance", icon: "qr_code_scanner", label: "QR Attendance", desc: "Live check-in" },
  { href: "/(app)/dashboard/youth-leader", icon: "groups", label: "Youth Leader", desc: "Manage youth" },
  { href: "/(app)/dashboard/womens", icon: "diversity_3", label: "Women's Ministry", desc: "Programs & prayer" },
  { href: "/(app)/dashboard/sunday-school", icon: "school", label: "Sunday School", desc: "Classes & attendance" },
  { href: "/(app)/dashboard/treasury", icon: "account_balance", label: "Treasury", desc: "Finances" },
  { href: "/(app)/attendance", icon: "how_to_reg", label: "Attendance", desc: "All services" },
  { href: "/(app)/announcements", icon: "campaign", label: "Announcements", desc: "Publish & manage" },
  { href: "/(app)/communications", icon: "mail", label: "Messages", desc: "Communications" },
  { href: "/(app)/members", icon: "groups", label: "Members", desc: "Directory" },
  { href: "/(app)/reports", icon: "monitoring", label: "Reports", desc: "Analytics" },
];

export default function DashboardIndex() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Dashboard" icon="dashboard" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">Dashboards</h2>
          <p className="text-sm text-on-surface-variant">All operational modules</p>
        </section>

        <section>
          <SectionTitle title="Modules" />
          <div className="grid grid-cols-2 gap-3">
            {MODULES.map((m) => (
              <Link key={m.href} href={m.href} className="neo-raised neo-interactive rounded-2xl p-4 flex flex-col gap-2 transition-token hover:shadow-elevation-1 active:scale-[0.97]">
                <div className="size-10 rounded-xl neo-pressed flex items-center justify-center text-primary shrink-0">
                  <Icon name={m.icon} size="md" />
                </div>
                <p className="font-semibold text-on-surface text-sm mt-1">{m.label}</p>
                <p className="text-[11px] text-on-surface-variant">{m.desc}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
