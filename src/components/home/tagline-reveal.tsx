"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePerformanceTier } from "@/components/motion/performance-provider";

const TAGLINE_LINES = [
  "Clear scope before you build.",
  "Full ownership of your domain,",
  "and websites engineered to convert.",
] as const;

const LINE_WORD_STARTS = TAGLINE_LINES.reduce<number[]>((acc, line, idx) => {
  if (idx === 0) return [0];
  const prevCount = TAGLINE_LINES[idx - 1].split(" ").length;
  return [...acc, acc[idx - 1] + prevCount];
}, []);

const TOTAL_WORDS = TAGLINE_LINES.reduce(
  (sum, line) => sum + line.split(" ").length,
  0
);

export function TaglineReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = usePerformanceTier();
  const [activeCount, setActiveCount] = useState<number>(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setActiveCount(TOTAL_WORDS);
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    let rafPending = false;
    let isNearViewport = false;

    const updateProgress = () => {
      rafPending = false;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Progress runs smoothly as the section travels across the middle band of the viewport
      const start = vh * 0.78;
      const end = vh * 0.24;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      const nextCount = Math.round(clamped * TOTAL_WORDS);

      setActiveCount((prev) => (nextCount > prev ? nextCount : prev));
    };

    const scheduleUpdate = () => {
      if (!isNearViewport || rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(updateProgress);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isNearViewport = entries[0]?.isIntersecting ?? false;
        if (isNearViewport) {
          scheduleUpdate();
        }
      },
      { rootMargin: "120px 0px 120px 0px", threshold: 0 }
    );

    observer.observe(section);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    updateProgress();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Studio commitment"
      className="bg-[#000000] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-[680px]">
          <p className="heading-2 text-[#F2F2F0]">
            {TAGLINE_LINES.map((line, lineIdx) => {
              const words = line.split(" ");
              const lineStart = LINE_WORD_STARTS[lineIdx];

              return (
                <React.Fragment key={line}>
                  {words.map((word, wordIdx) => {
                    const globalIdx = lineStart + wordIdx;
                    const isActive =
                      prefersReducedMotion || globalIdx < activeCount;

                    return (
                      <React.Fragment key={`${lineIdx}-${wordIdx}`}>
                        <span
                          className={`inline-block transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActive ? "opacity-100" : "opacity-30"
                          }`}
                        >
                          {word}
                        </span>
                        {wordIdx < words.length - 1 ? " " : ""}
                      </React.Fragment>
                    );
                  })}
                  {lineIdx < TAGLINE_LINES.length - 1 && <br />}
                </React.Fragment>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
