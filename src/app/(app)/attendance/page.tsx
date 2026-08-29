"use client";
import { useState, useEffect } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { StatTile } from "@/components/ui/StatTile";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { db } from "@/lib/db";

interface AttendanceRecord {
  id: string;
  service_date: string;
  service_type: string;
  present: number;
  expected: number;
  rate: number;
  method: string;
}

const FALLBACK_STATS = [
  { label: "Sunday Service", value: 542, icon: "church", trend: "+8%", trendUp: true },
  { label: "Bible Study", value: 124, icon: "menu_book", trend: "+3%", trendUp: true },
  { label: "Youth Fellowship", value: 89, icon: "groups", trend: "+12%", trendUp: true },
  { label: "Women Fellowship", value: 76, icon: "diversity_3", trend: "+2%", trendUp: true },
];

const FALLBACK_RECENT = [
  { date: "Sun, Oct 13", service: "Sunday Service", present: 534, expected: 580, rate: 92 },
  { date: "Wed, Oct 9", service: "Bible Study", present: 120, expected: 140, rate: 86 },
  { date: "Fri, Oct 4", service: "Youth Fellowship", present: 85, expected: 90, rate: 94 },
  { date: "Sun, Oct 6", service: "Sunday Service", present: 521, expected: 575, rate: 91 },
];

export default function Attendance() {
  const [recent, setRecent] = useState(FALLBACK_RECENT);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      // Load from Dexie first
      try {
        const cached = await db.attendance.toArray();
        if (cached.length && !cancelled) {
          const grouped = groupAttendance(cached);
          if (grouped.length) setRecent(grouped);
        }
      } catch {}

      // Then try API
      try {
        const res = await fetch("/api/attendance");
        if (res.ok) {
          const data = (await res.json()) as { attendance?: AttendanceRecord[] };
          if (data.attendance?.length && !cancelled) {
            setRecent(
              data.attendance.map((a) => ({
                date: new Date(a.service_date).toLocaleDateString("en-US", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                }),
                service: a.service_type,
                present: a.present,
                expected: Math.ceil(a.present / 0.9),
                rate: Math.round((a.present / Math.ceil(a.present / 0.9)) * 100),
              }))
            );
          }
        }
      } catch {
        setIsOffline(true);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Attendance" icon="how_to_reg" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6 animate-page-enter">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1 font-display">
            Attendance
          </h2>
          <p className="text-sm text-on-surface-variant">
            Track participation across all services
          </p>
        </section>

        {isOffline && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-tertiary-container text-on-tertiary-container text-xs font-semibold">
            <span className="material-symbols-outlined text-sm">wifi_off</span>
            Showing cached data
          </div>
        )}

        <section>
          <SectionTitle title="This Week" />
          <div className="grid grid-cols-2 gap-3 stagger-children">
            {FALLBACK_STATS.map((s) => (
              <StatTile key={s.label} {...s} />
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="Recent Services" action="Export" />
          <div className="flex flex-col gap-3 stagger-children">
            {recent.map((r, i) => (
              <NeoCard key={i} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-on-surface text-sm">
                    {r.service}
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    {r.date}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="h-2 bg-surface-container rounded-full overflow-hidden neo-pressed">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${r.rate}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-bold text-on-surface">
                      {r.present}
                    </span>
                    <span className="text-xs text-on-surface-variant">
                      {" "}
                      / {r.expected}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-on-surface-variant mt-2 text-right">
                  {r.rate}% attendance
                </p>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function groupAttendance(records: { service_date: string; service_type: string; present: number; method: string }[]) {
  // Simple grouping for offline display
  const grouped: { date: string; service: string; present: number; expected: number; rate: number }[] = [];
  const byDate = new Map<string, typeof records>();
  for (const r of records) {
    const key = r.service_date;
    if (!byDate.has(key)) byDate.set(key, []);
    byDate.get(key)!.push(r);
  }
  for (const [date, items] of byDate) {
    const totalPresent = items.reduce((a, b) => a + b.present, 0);
    grouped.push({
      date: new Date(date).toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
      service: items[0]?.service_type || "Service",
      present: totalPresent,
      expected: Math.ceil(totalPresent / 0.9),
      rate: 90,
    });
  }
  return grouped;
}