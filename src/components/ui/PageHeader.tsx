"use client";
import Link from "next/link";
import { Icon } from "./Icon";
import { Breadcrumb } from "./Breadcrumb";
import { LanguageToggle } from "./LanguageToggle";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: string;
  iconFilled?: boolean;
  backHref?: string;
  action?: React.ReactNode;
  showLanguageToggle?: boolean;
  breadcrumb?: BreadcrumbItem[];
}

export function PageHeader({ title, subtitle, icon, iconFilled, backHref, action, showLanguageToggle = true, breadcrumb }: PageHeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-outline-variant px-6 py-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        {backHref ? (
          <Link href={backHref} className="size-9 rounded-full neo-raised neo-interactive flex items-center justify-center shrink-0">
            <Icon name="arrow_back" size="md" />
          </Link>
        ) : icon ? (
          <div className="size-9 rounded-full neo-raised flex items-center justify-center shrink-0">
            <Icon name={icon} size="md" fill={iconFilled} />
          </div>
        ) : null}
        <div className="min-w-0">
          {breadcrumb && breadcrumb.length > 0 && (
            <Breadcrumb items={breadcrumb} className="mb-1" />
          )}
          <h1 className="text-lg font-semibold text-on-surface truncate">{title}</h1>
          {subtitle && <p className="text-xs text-on-surface-variant truncate">{subtitle}</p>}
        </div>
      </div>
      <div className="shrink-0 flex items-center gap-2">
        {showLanguageToggle && <LanguageToggle />}
        {action}
      </div>
    </header>
  );
}
