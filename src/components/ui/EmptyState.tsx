"use client";
import { Icon } from "./Icon";

interface EmptyStateProps {
  icon: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className = "" }: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center text-center gap-4 padding animate-fade-in stagger-children ${className}`}>
      <div className="text-on-surface-variant">
        <Icon name={icon} size="xl" />
      </div>
      <h2 className="text-lg font-semibold text-on-surface">{title}</h2>
      {description && (
        <p className="text-sm text-on-surface-variant max-w-sm">{description}</p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
