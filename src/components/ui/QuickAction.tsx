"use client";
import Link from "next/link";
interface QuickActionProps {
  href?: string;
  icon: string;
  label: string;
  onClick?: () => void;
  active?: boolean;
}
export function QuickAction({ href, icon, label, onClick, active }: QuickActionProps) {
  const cls = `flex flex-col items-center justify-center gap-1.5 p-4 rounded-xl neo-raised neo-interactive transition-all ${active ? "text-primary bg-primary-container" : "text-on-surface-variant"}`;
  const inner = (
    <>
      <span className="material-symbols-outlined text-2xl" data-weight={active ? "fill" : "normal"} style={active ? { fontVariationSettings: "'FILL' 1" } : {}}>{icon}</span>
      <span className="text-xs font-semibold">{label}</span>
    </>
  );
  if (href) return <Link href={href} className={cls}>{inner}</Link>;
  if (onClick) return <button onClick={onClick} className={cls} type="button">{inner}</button>;
  return <div className={cls}>{inner}</div>;
}
