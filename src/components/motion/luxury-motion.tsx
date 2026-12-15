"use client";

import React from "react";
import { motion, MotionConfig } from "framer-motion";
import {
  PerformanceProvider,
  usePerformanceTier,
} from "@/components/motion/performance-provider";

export const EDITORIAL_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];
export const LUXURY_EASE = EDITORIAL_EASE;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <PerformanceProvider>{children}</PerformanceProvider>
    </MotionConfig>
  );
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
  y = 32,
  immediate = false,
}: LuxuryRevealProps) {
  const { prefersReducedMotion } = usePerformanceTier();

  if (immediate) {
    return (
      <div
        style={{ animationDelay: `${Math.round(delay * 1000)}ms` }}
        className={`editorial-fade-enter ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.68, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HairlineRule({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`h-px w-full bg-[#313131] ${className}`}
    />
  );
}
