"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { usePerformanceTier } from "@/components/motion/performance-provider";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonInteractiveState = "idle" | "loading" | "success" | "disabled";

interface RipplePoint {
  id: number;
  x: number;
  y: number;
}

export interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  state?: ButtonInteractiveState;
  loadingText?: string;
  successText?: string;
  icon?: React.ReactNode;
  href?: string;
  external?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
  onClick?: (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => void;
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[44px] px-4 py-2 text-[11px]",
  md: "min-h-[44px] px-6 py-3 text-xs",
  lg: "min-h-[48px] px-7 py-3.5 text-xs",
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "border border-[#5268B8] bg-[#141821] text-[#F2F2F0] shadow-[0_0_0_1px_rgba(139,155,203,0.12)] hover:border-[#8B9BCB] hover:text-[#FFFFFF]",
  secondary:
    "border border-[#202530] bg-[#0D1016] text-[#F2F2F0] hover:border-[#5268B8] hover:text-[#FFFFFF]",
  ghost:
    "border border-transparent bg-transparent text-[#9095A1] hover:border-[#202530] hover:text-[#F2F2F0]",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  state = "idle",
  loadingText = "Processing...",
  successText = "Confirmed",
  icon,
  href,
  external = false,
  type = "button",
  disabled = false,
  className = "",
  ariaLabel,
  onClick,
}: ButtonProps) {
  const { allowRichMotion, scrollTo } = usePerformanceTier();
  const rootRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [ripples, setRipples] = useState<RipplePoint[]>([]);

  // GPU-only magnetic cursor tracking (desktop fine-pointer only)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const magneticX = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.4 });
  const magneticY = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.4 });

  const isDisabled = disabled || state === "disabled" || state === "loading";
  const isPrimary = variant === "primary";
  const isSecondaryOrGhost = variant === "secondary" || variant === "ghost";

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!allowRichMotion || !isPrimary || isDisabled) return;
    const node = rootRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-6, Math.min(6, offsetX * 0.14)));
    rawY.set(Math.max(-4, Math.min(4, offsetY * 0.18)));
  }

  function handlePointerEnter() {
    if (!isDisabled) setHovered(true);
  }

  function handlePointerLeave() {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (isDisabled) return;
    const node = rootRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
    const y = e.clientY ? e.clientY - rect.top : rect.height / 2;
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev.slice(-2), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((item) => item.id !== id));
    }, 520);
  }

  const baseClassName = [
    "group relative inline-flex select-none items-center justify-center overflow-hidden rounded-[2px] font-mono uppercase tracking-[0.14em]",
    "transition-[border-color,color,background-color] duration-200",
    SIZE_CLASSES[size],
    VARIANT_CLASSES[variant],
    isDisabled ? "cursor-not-allowed opacity-55" : "cursor-pointer",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const innerContent = (
    <>
      {/* Primary luminous sweep + subtle ambient surface glow on hover */}
      {isPrimary && (
        <>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-[#5268B8]/0 via-[#8B9BCB]/18 to-[#5268B8]/0 transition-opacity duration-300 ${
              hovered || state === "loading" ? "opacity-100" : "opacity-0"
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#F2F2F0]/18 to-transparent ${
              hovered || state === "loading"
                ? "button-shimmer-sweep opacity-100"
                : "opacity-0"
            }`}
          />
        </>
      )}

      {/* Secondary / Ghost liquid fill upward wipe */}
      {isSecondaryOrGhost && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 origin-bottom bg-[#141821] transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] ${
            hovered && !isDisabled ? "scale-y-100" : "scale-y-0"
          }`}
        />
      )}

      {/* Active spring press glow ripple (GPU transform + opacity only) */}
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          aria-hidden="true"
          initial={{ scale: 0, opacity: 0.45 }}
          animate={{ scale: 2.8, opacity: 0 }}
          transition={{ duration: 0.48, ease: [0.19, 1, 0.22, 1] }}
          style={{ left: ripple.x - 40, top: ripple.y - 40 }}
          className="pointer-events-none absolute h-20 w-20 rounded-full bg-[#8B9BCB]/35"
        />
      ))}

      {/* Content state machine: idle | loading | success | disabled */}
      <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
        <AnimatePresence mode="wait" initial={false}>
          {state === "loading" ? (
            <motion.span
              key="loading"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="inline-flex items-center gap-2"
            >
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 animate-spin rounded-full border-[1.5px] border-[#8B9BCB]/35 border-t-[#F2F2F0]"
              />
              <span>{loadingText}</span>
            </motion.span>
          ) : state === "success" ? (
            <motion.span
              key="success"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.22, ease: [0.19, 1, 0.22, 1] }}
              className="inline-flex items-center gap-2 text-emerald-200"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5 fill-none stroke-current"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <motion.path
                  d="M3.2 8.4L6.4 11.4L12.8 4.8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                />
              </svg>
              <span>{successText}</span>
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="inline-flex items-center gap-2.5"
            >
              {isSecondaryOrGhost ? (
                <span className="relative inline-flex overflow-hidden">
                  <span
                    className={`inline-block transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                      hovered && !isDisabled ? "-translate-y-full" : "translate-y-0"
                    }`}
                  >
                    {children}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 inline-block text-[#8B9BCB] transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                      hovered && !isDisabled ? "translate-y-0" : "translate-y-full"
                    }`}
                  >
                    {children}
                  </span>
                </span>
              ) : (
                <span>{children}</span>
              )}

              {icon !== undefined && (
                <span
                  aria-hidden="true"
                  className={`inline-flex transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                    hovered && !isDisabled ? "translate-x-1" : "translate-x-0"
                  }`}
                >
                  {icon}
                </span>
              )}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </>
  );

  function handleAnchorClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (isDisabled) {
      e.preventDefault();
      return;
    }
    if (href && href.startsWith("#")) {
      e.preventDefault();
      scrollTo(href);
    }
    onClick?.(e);
  }

  return (
    <motion.div
      ref={rootRef}
      style={allowRichMotion && isPrimary ? { x: magneticX, y: magneticY } : undefined}
      whileTap={isDisabled ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 480, damping: 28 }}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      className="inline-flex"
    >
      {href ? (
        external || href.startsWith("#") || href.startsWith("mailto:") ? (
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            aria-label={ariaLabel}
            aria-disabled={isDisabled || undefined}
            onClick={handleAnchorClick}
            className={baseClassName}
          >
            {innerContent}
          </a>
        ) : (
          <Link
            href={href}
            aria-label={ariaLabel}
            aria-disabled={isDisabled || undefined}
            onClick={handleAnchorClick}
            className={baseClassName}
          >
            {innerContent}
          </Link>
        )
      ) : (
        <button
          type={type}
          disabled={isDisabled}
          aria-label={ariaLabel}
          onClick={onClick}
          className={baseClassName}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
