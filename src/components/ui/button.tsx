"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "@phosphor-icons/react";
import { usePerformanceTier } from "@/components/motion/performance-provider";
import { EDITORIAL_EASE } from "@/components/motion/luxury-motion";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "xsm" | "sm" | "md" | "lg";
export type ButtonInteractiveState = "idle" | "loading" | "success" | "disabled";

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
  xsm: "button-xsm px-2 py-1 rounded-sm gap-2",
  sm: "button-sm px-3 py-2 rounded-lg gap-2",
  md: "button-md px-3 py-2 rounded-lg gap-2",
  lg: "button-lg px-4 py-3 rounded-xl gap-3",
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "border border-[#5268B8] bg-[#272727] text-[#FFFFFF] hover:border-[#8B9BCB] hover:bg-[#313131]",
  secondary:
    "border border-[#313131] bg-[#181818] text-[#F2F2F0] hover:border-[#5268B8] hover:bg-[#1F1F1F]",
  ghost:
    "border border-transparent bg-transparent text-[#B0B0B0] hover:border-[#313131] hover:bg-[#181818] hover:text-[#F2F2F0]",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  state = "idle",
  loadingText = "Processing",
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
  const { scrollTo, prefersReducedMotion } = usePerformanceTier();
  const isDisabled = disabled || state === "disabled" || state === "loading";

  const baseClassName = [
    "group inline-flex max-w-full select-none items-center justify-center text-center whitespace-normal sm:whitespace-nowrap",
    "transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "active:scale-[0.98]",
    SIZE_CLASSES[size],
    VARIANT_CLASSES[variant],
    isDisabled ? "cursor-not-allowed opacity-60 pointer-events-none" : "cursor-pointer",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content =
    state === "loading" ? (
      <span className="inline-flex items-center gap-2">
        <span
          aria-hidden="true"
          className="skeleton-pulse inline-block h-2 w-4 rounded-sm bg-[#8B9BCB]"
        />
        <span>{loadingText}</span>
      </span>
    ) : state === "success" ? (
      <span className="inline-flex items-center gap-2 text-[#8B9BCB]">
        <Check size={16} weight="bold" aria-hidden="true" />
        <span>{successText}</span>
      </span>
    ) : (
      <>
        <span>{children}</span>
        {icon !== undefined && (
          <motion.span
            aria-hidden="true"
            className="inline-flex shrink-0 items-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5"
          >
            {icon}
          </motion.span>
        )}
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
    } else if (
      href &&
      href.startsWith("/#") &&
      typeof window !== "undefined" &&
      window.location.pathname === "/"
    ) {
      e.preventDefault();
      scrollTo(href.slice(1));
    }
    onClick?.(e);
  }

  if (href) {
    const isDirectAnchor =
      external ||
      href.startsWith("#") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("https://");

    if (isDirectAnchor) {
      return (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          aria-label={ariaLabel}
          aria-disabled={isDisabled || undefined}
          onClick={handleAnchorClick}
          className={baseClassName}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        href={href}
        aria-label={ariaLabel}
        aria-disabled={isDisabled || undefined}
        onClick={handleAnchorClick}
        className={baseClassName}
      >
        {content}
      </Link>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      aria-label={ariaLabel}
      whileTap={prefersReducedMotion || isDisabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
      onClick={onClick}
      className={baseClassName}
    >
      {content}
    </motion.button>
  );
}
