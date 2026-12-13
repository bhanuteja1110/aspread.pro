"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";

export const LUXURY_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface LuxuryRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}

export function LuxuryReveal({
  children,
  className = "",
  delay = 0,
  y = 18,
  immediate = false,
}: LuxuryRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(true);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (immediate) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const el = ref.current;
    if (!el) return;

    const isVisibleOrPassed = () => el.getBoundingClientRect().top <= window.innerHeight * 0.98;
    if (isVisibleOrPassed()) return;

    setArmed(true);
    setRevealed(false);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: "100px 0px 100px 0px" }
    );

    observer.observe(el);

    const onScrollOrResize = () => {
      if (isVisibleOrPassed()) {
        setRevealed(true);
        observer.disconnect();
      }
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [immediate]);

  // Pure CSS keyframe + @media (prefers-reduced-motion) guarantees identical SSR & client DOM
  if (immediate) {
    return (
      <div
        style={{ animationDelay: `${Math.round(delay * 1000)}ms` }}
        className={`luxury-fade-enter ${className}`}
      >
        {children}
      </div>
    );
  }

  const hiddenOffscreen = armed && !revealed;

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={hiddenOffscreen ? { opacity: 0, y } : { opacity: 1, y: 0 }}
      transition={
        hiddenOffscreen
          ? { duration: 0 }
          : { duration: 0.65, delay, ease: LUXURY_EASE }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HairlineRule({
  className = "",
  delay = 0,
  immediate = false,
}: {
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(true);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (immediate) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const el = ref.current;
    if (!el) return;

    const check = () => el.getBoundingClientRect().top <= window.innerHeight * 0.98;
    if (check()) return;

    setArmed(true);
    setRevealed(false);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting || e.boundingClientRect.top <= window.innerHeight)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "100px 0px 100px 0px" }
    );
    observer.observe(el);

    const onScroll = () => {
      if (check()) {
        setRevealed(true);
        observer.disconnect();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [immediate]);

  if (immediate) {
    return (
      <div
        aria-hidden="true"
        style={{ animationDelay: `${Math.round(delay * 1000)}ms` }}
        className={`luxury-rule-sweep h-px w-full bg-[#202530] ${className}`}
      />
    );
  }

  const hiddenOffscreen = armed && !revealed;

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      initial={false}
      animate={{ scaleX: hiddenOffscreen ? 0 : 1 }}
      transition={
        hiddenOffscreen
          ? { duration: 0 }
          : { duration: 0.8, delay, ease: LUXURY_EASE }
      }
      style={{ transformOrigin: "left center" }}
      className={`h-px w-full bg-[#202530] ${className}`}
    />
  );
}
