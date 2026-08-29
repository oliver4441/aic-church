"use client";
interface StatTileProps {
  label: string;
  value: string | number;
  icon: string;
  trend?: string;
  trendUp?: boolean;
}
export function StatTile({ label, value, icon, trend, trendUp }: StatTileProps) {
  return (
    <div className="bg-surface rounded-2xl p-4 neo-raised flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="material-symbols-outlined text-primary text-xl">{icon}</span>
        {trend && (
          <span className={`text-xs font-semibold ${trendUp ? "text-tertiary" : "text-error"}`}>
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-2xl font-semibold text-on-surface font-display tabular-nums">{value}</p>
        <p className="text-xs text-on-surface-variant mt-0.5">{label}</p>
      </div>
    </div>
  );
}
