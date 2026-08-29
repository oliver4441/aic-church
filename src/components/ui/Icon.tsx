import type { CSSProperties } from "react";

interface IconProps {
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  fill?: boolean;
  className?: string;
  onClick?: () => void;
}

const SIZE_MAP: Record<NonNullable<IconProps["size"]>, number> = {
  sm: 18,
  md: 24,
  lg: 28,
  xl: 32,
};

export function Icon({
  name,
  size = "md",
  fill = false,
  className = "",
  onClick,
}: IconProps) {
  const px = SIZE_MAP[size];

  const style: CSSProperties = {
    fontSize: `${px}px`,
    fontVariationSettings: fill
      ? `"FILL" 1, "wght" 600, "GRAD" 0, "opsz" ${px}`
      : `"FILL" 0, "wght" 400, "GRAD" 0, "opsz" ${px}`,
  };

  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={style}
      onClick={onClick}
    >
      {name}
    </span>
  );
}
