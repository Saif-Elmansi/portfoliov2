import React from "react";

interface CrosshairCornersProps {
  className?: string;
  accentOnHover?: boolean;
}

/**
 * Renders subtle #E2E8F0 / slate architectural "+" markers at card corners.
 */
export function CrosshairCorners({
  className = "",
  accentOnHover = true,
}: CrosshairCornersProps) {
  const colorClass = accentOnHover
    ? "text-[#CBD5E1] transition-colors duration-300 group-hover:text-[#FF5A36]"
    : "text-[#CBD5E1]";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      <span
        className={`absolute -top-2 -left-1.5 font-mono text-xs leading-none select-none ${colorClass}`}
      >
        +
      </span>
      <span
        className={`absolute -top-2 -right-1.5 font-mono text-xs leading-none select-none ${colorClass}`}
      >
        +
      </span>
      <span
        className={`absolute -bottom-2 -left-1.5 font-mono text-xs leading-none select-none ${colorClass}`}
      >
        +
      </span>
      <span
        className={`absolute -right-1.5 -bottom-2 font-mono text-xs leading-none select-none ${colorClass}`}
      >
        +
      </span>
    </div>
  );
}
