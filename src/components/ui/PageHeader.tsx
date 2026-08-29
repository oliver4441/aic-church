"use client";
import Link from "next/link";
interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: string;
  iconFilled?: boolean;
  backHref?: string;
  action?: React.ReactNode;
}
export function PageHeader({ title, subtitle, icon, iconFilled, backHref, action }: PageHeaderProps) {
  return (
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-outline-variant px-6 py-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        {backHref ? (
          <Link href={backHref} className="size-9 rounded-full neo-raised neo-interactive flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-on-surface-variant text-xl">arrow_back</span>
          </Link>
        ) : icon ? (
          <div className="size-9 rounded-full neo-raised flex items-center justify-center shrink-0">
            <span className={`material-symbols-outlined text-primary text-xl`} data-weight={iconFilled ? "fill" : "normal"} style={iconFilled ? { fontVariationSettings: "'FILL' 1" } : {}}>
              {icon}
            </span>
          </div>
        ) : null}
        <div className="min-w-0">
          <h1 className="text-lg font-semibold text-on-surface truncate">{title}</h1>
          {subtitle && <p className="text-xs text-on-surface-variant truncate">{subtitle}</p>}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}
