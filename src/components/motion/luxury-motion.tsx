"use client";

import React from "react";
import { motion, MotionConfig } from "framer-motion";
import { PerformanceProvider } from "@/components/motion/performance-provider";

export const LUXURY_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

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
  y = 18,
  immediate = false,
}: LuxuryRevealProps) {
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

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.62, delay, ease: LUXURY_EASE }}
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
  if (immediate) {
    return (
      <div
        aria-hidden="true"
        style={{ animationDelay: `${Math.round(delay * 1000)}ms` }}
        className={`luxury-rule-sweep h-px w-full bg-[#202530] ${className}`}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.72, delay, ease: LUXURY_EASE }}
      style={{ transformOrigin: "left center" }}
      className={`h-px w-full bg-[#202530] ${className}`}
    />
  );
}
