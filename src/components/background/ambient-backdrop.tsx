import React from "react";

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#000000]"
    >
      <div className="mx-auto hidden h-full max-w-6xl justify-between px-8 lg:flex">
        <span className="h-full w-px bg-[#1F1F1F]" />
        <span className="h-full w-px bg-[#181818]" />
        <span className="h-full w-px bg-[#1F1F1F]" />
      </div>
    </div>
  );
}
