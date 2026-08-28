"use client";
import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

const QR_PAYLOAD = "AIC-ATTENDANCE-OCT20-2024-9AM-547XYZ";
const RECENT_SCANS = [
  { time: "8:02 AM", name: "Sarah K.", method: "QR" },
  { time: "8:03 AM", name: "Joseph O.", method: "QR" },
  { time: "8:04 AM", name: "Mary A.", method: "QR" },
  { time: "8:05 AM", name: "Peter K.", method: "QR" },
  { time: "8:06 AM", name: "Grace W.", method: "QR" },
];

export default function QRAttendance() {
  const [scans, setScans] = useState(RECENT_SCANS);

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="QR Attendance" icon="qr_code_scanner" subtitle="Sunday, October 20" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6">
        <NeoCard className="p-6 text-center">
          <p className="text-xs uppercase tracking-wider text-on-surface-variant mb-2">Live Attendance</p>
          <p className="text-5xl font-bold text-primary mb-1">{scans.length * 12}</p>
          <p className="text-sm text-on-surface-variant">Scanned this session</p>
        </NeoCard>

        <NeoCard className="p-6 text-center">
          <p className="text-xs uppercase tracking-wider text-on-surface-variant mb-3">Service QR Code</p>
          <div className="mx-auto w-56 h-56 bg-white rounded-2xl p-4 neo-raised flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <rect x="0" y="0" width="100" height="100" fill="white" />
              {Array.from({ length: 100 }).map((_, i) => {
                const x = (i % 10) * 10;
                const y = Math.floor(i / 10) * 10;
                const filled = (i * 7 + 13) % 3 === 0;
                return filled ? <rect key={i} x={x} y={y} width="9" height="9" fill="#2e3040" /> : null;
              })}
              <rect x="0" y="0" width="30" height="30" fill="none" stroke="#2e3040" strokeWidth="3" />
              <rect x="70" y="0" width="30" height="30" fill="none" stroke="#2e3040" strokeWidth="3" />
              <rect x="0" y="70" width="30" height="30" fill="none" stroke="#2e3040" strokeWidth="3" />
              <rect x="5" y="5" width="20" height="20" fill="#2e3040" />
              <rect x="75" y="5" width="20" height="20" fill="#2e3040" />
              <rect x="5" y="75" width="20" height="20" fill="#2e3040" />
            </svg>
          </div>
          <p className="text-xs text-on-surface-variant mt-3">Members scan this code at the entrance</p>
        </NeoCard>

        <div className="grid grid-cols-2 gap-3">
          <button className="neo-raised neo-interactive py-3 rounded-xl font-semibold text-on-surface flex items-center justify-center gap-2" type="button">
            <span className="material-symbols-outlined">qr_code_scanner</span>
            Scan
          </button>
          <button className="bg-primary text-on-primary neo-raised neo-interactive py-3 rounded-xl font-semibold flex items-center justify-center gap-2" type="button">
            <span className="material-symbols-outlined">share</span>
            Display
          </button>
        </div>

        <section>
          <SectionTitle title="Recent Scans" action="View all" />
          <div className="flex flex-col gap-2">
            {scans.map((s, i) => (
              <NeoCard key={i} className="p-3 flex items-center gap-3">
                <div className="size-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs font-bold shrink-0">
                  {s.time.split(":")[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-on-surface">{s.name}</p>
                  <p className="text-xs text-on-surface-variant">{s.time} &middot; {s.method}</p>
                </div>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
