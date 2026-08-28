"use client";
export function NeoCard({ children, className = "", pressed = false, onClick }: { children: React.ReactNode; className?: string; pressed?: boolean; onClick?: () => void }) {
  const base = `bg-background rounded-2xl p-5 neo-raised${pressed ? " neo-pressed" : ""} ${className}`;
  if (onClick) return <button onClick={onClick} type="button" className={`${base} text-left w-full neo-interactive`}>{children}</button>;
  return <div className={base}>{children}</div>;
}
