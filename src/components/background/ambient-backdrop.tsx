import React from "react";

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#08090C]"
    >
      {/* Subtle architectural vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 50% 0%, #0D1016 0%, #08090C 72%)",
        }}
      />

      {/* Primary midnight-indigo & muted-blue blended atmospheric field */}
      <div
        className="ambient-drift-a absolute -top-[22%] left-[12%] h-[68vh] w-[72vw] rounded-full opacity-55 will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(53, 61, 113, 0.22) 0%, rgba(82, 104, 184, 0.08) 42%, rgba(8, 9, 12, 0) 74%)",
        }}
      />

      {/* Secondary graphite & cool highlight counter-field */}
      <div
        className="ambient-drift-b absolute right-[-14%] bottom-[-18%] h-[70vh] w-[66vw] rounded-full opacity-50 will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(82, 104, 184, 0.14) 0%, rgba(32, 37, 48, 0.24) 45%, rgba(8, 9, 12, 0) 76%)",
        }}
      />

      {/* Faint architectural vertical guide lines on wide displays */}
      <div className="mx-auto hidden h-full max-w-6xl justify-between px-10 lg:flex">
        <span className="h-full w-px bg-[#202530]/45" />
        <span className="h-full w-px bg-[#202530]/30" />
        <span className="h-full w-px bg-[#202530]/45" />
      </div>

      {/* Ultra-delicate matte noise texture eliminating gradient banding */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.028]">
        <filter id="black-luxury-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#black-luxury-grain)" />
      </svg>
    </div>
  );
}
