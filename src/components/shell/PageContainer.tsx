import { ReactNode } from "react";

export function PageContainer({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`max-w-md mx-auto min-h-screen bg-background text-on-background ${className}`}
    >
      {children}
    </div>
  );
}
