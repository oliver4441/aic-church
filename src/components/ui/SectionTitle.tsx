"use client";
interface SectionTitleProps {
  title: string;
  icon?: string;
  action?: string;
  onAction?: () => void;
}
export function SectionTitle({ title, icon, action, onAction }: SectionTitleProps) {
  return (
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {icon && <span className="material-symbols-outlined text-tertiary text-lg">{icon}</span>}
          <h3 className="font-semibold text-base text-on-surface">{title}</h3>
        </div>
        {action && (
          <button onClick={onAction} className="text-xs text-primary font-semibold hover:opacity-80 transition-opacity">{action}</button>
        )}
      </div>
  );
}
