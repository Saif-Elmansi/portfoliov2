import React from "react";

export function ArchitecturalBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Clean Soft Off-White / Light Grey Base */}
      <div className="absolute inset-0 bg-[#F8F9FA]" />

      {/* Very subtle #E2E8F0 architectural grid lines */}
      <div className="architectural-grid absolute inset-0 opacity-70" />

      {/* Subtle "+" crosshair markers */}
      <div className="architectural-crosshairs absolute inset-0 opacity-60" />

      {/* Soft top fade so content breathes cleanly */}
      <div
        className="absolute inset-x-0 top-0 h-64"
        style={{
          background:
            "linear-gradient(180deg, rgba(248, 249, 250, 0.85) 0%, rgba(248, 249, 250, 0) 100%)",
        }}
      />
    </div>
  );
}
