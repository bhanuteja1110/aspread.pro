import React from "react";

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#08090C]"
    >
      {/* Lightweight static architectural gradient (zero SVG turbulence filters) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 50% 0%, #0D1016 0%, #08090C 74%)",
        }}
      />

      {/* Desktop-only subtle GPU-composited atmospheric fields (disabled on mobile for locked 60fps scroll) */}
      <div
        className="ambient-drift-a absolute -top-[20%] left-[12%] hidden h-[64vh] w-[68vw] rounded-full opacity-50 md:block"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(53, 61, 113, 0.20) 0%, rgba(82, 104, 184, 0.07) 42%, rgba(8, 9, 12, 0) 74%)",
        }}
      />

      <div
        className="ambient-drift-b absolute right-[-14%] bottom-[-18%] hidden h-[64vh] w-[62vw] rounded-full opacity-45 md:block"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(82, 104, 184, 0.13) 0%, rgba(32, 37, 48, 0.22) 45%, rgba(8, 9, 12, 0) 76%)",
        }}
      />

      {/* Static subtle radial tint on mobile (zero continuous animation) */}
      <div
        className="absolute inset-x-0 top-0 h-[55vh] opacity-40 md:hidden"
        style={{
          background:
            "radial-gradient(circle at 50% 10%, rgba(53, 61, 113, 0.22) 0%, rgba(8, 9, 12, 0) 70%)",
        }}
      />

      {/* Faint architectural vertical guide lines on wide displays */}
      <div className="mx-auto hidden h-full max-w-6xl justify-between px-10 lg:flex">
        <span className="h-full w-px bg-[#202530]/45" />
        <span className="h-full w-px bg-[#202530]/30" />
        <span className="h-full w-px bg-[#202530]/45" />
      </div>
    </div>
  );
}
