"use client";

import { useEffect, useState } from "react";

export function StatusBar() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => {
      const d = new Date();
      const hh = String(d.getHours()).padStart(2, "0");
      const mm = String(d.getMinutes()).padStart(2, "0");
      setTime(`${hh}:${mm}`);
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="safe-top flex items-center justify-between px-6 pt-2 pb-1 text-[13px] font-semibold text-on-background">
      <span className="tabular-nums">{time}</span>
      <div className="flex items-center gap-1.5">
        <span className="material-symbols-outlined text-[16px] leading-none">
          signal_cellular_alt
        </span>
        <span className="material-symbols-outlined text-[16px] leading-none">
          wifi
        </span>
        <span className="material-symbols-outlined text-[18px] leading-none">
          battery_full
        </span>
      </div>
    </div>
  );
}
