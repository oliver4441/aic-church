"use client";
import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
  if (items.length === 0) return null;

  return (
    <nav className={`flex items-center gap-1 text-xs ${className}`} aria-label="Breadcrumb">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        if (isLast) {
          return (
            <span key={index} className="text-on-surface truncate">
              {item.label}
            </span>
          );
        }
        return (
          <span key={index} className="flex items-center gap-1">
            <Link href={item.href || "#"} className="text-on-surface-variant transition-token hover:text-on-surface">
              {item.label}
            </Link>
            <span className="text-on-surface-variant select-none" aria-hidden="true">/</span>
          </span>
        );
      })}
    </nav>
  );
}
