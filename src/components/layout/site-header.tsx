"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { LUXURY_EASE } from "@/components/motion/luxury-motion";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 20;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-[background-color,border-color] duration-300 ${
        scrolled
          ? "border-b border-[#202530] bg-[#08090C]/96 md:bg-[#08090C]/86 md:backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div
        className={`luxury-fade-enter mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] sm:h-20 sm:px-8 lg:px-10 ${
          scrolled ? "md:scale-[0.99]" : "md:scale-100"
        }`}
      >
        <Link
          href="/"
          aria-label={siteConfig.company}
          className="group inline-flex min-h-[44px] items-center gap-2.5 text-sm tracking-tight text-[#F2F2F0]"
        >
          <Image
            src="/images/aspread-mark.png"
            alt=""
            width={20}
            height={20}
            priority
            className="h-4.5 w-4.5 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <Image
            src="/images/aspread-logo.png"
            alt={siteConfig.company}
            width={138}
            height={23}
            priority
            className="h-[14px] w-auto object-contain opacity-95 transition-opacity duration-300 group-hover:opacity-100"
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-2 md:flex">
          {siteConfig.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex min-h-[44px] items-center px-4 py-2 text-[13px] tracking-[0.04em] transition-colors duration-200 ${
                  active ? "text-[#F2F2F0]" : "text-[#9095A1] hover:text-[#F2F2F0]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="luxury-nav-active"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 32 }
                    }
                    className="absolute inset-x-4 bottom-2 h-px bg-[#8B9BCB]"
                  />
                )}
              </Link>
            );
          })}
          <div className="ml-2">
            <Button href="/contact#packages" variant="secondary" size="sm" icon="→">
              Packages
            </Button>
          </div>
        </nav>

        {/* Mobile menu trigger (44x44px minimum touch target) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="luxury-mobile-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-[#202530] bg-[#0D1016] px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2F2F0] transition-colors active:scale-95 hover:border-[#5268B8] md:hidden"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile full-screen drawer (no heavy backdrop-blur on mobile for locked 60fps) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="luxury-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: LUXURY_EASE }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-[#202530] bg-[#08090C] px-6 py-8 md:hidden"
          >
            <nav aria-label="Mobile links" className="flex flex-col divide-y divide-[#202530]">
              {siteConfig.nav.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: prefersReduced ? 0 : idx * 0.05,
                      ease: LUXURY_EASE,
                    }}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[60px] items-baseline justify-between py-5 text-2xl font-medium tracking-[-0.03em] text-[#F2F2F0] active:opacity-75"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-[#8B9BCB]">
                          0{idx + 1}
                        </span>
                        <span className={active ? "text-[#8B9BCB]" : ""}>{item.label}</span>
                      </span>
                      <span className="font-mono text-xs text-[#9095A1]">↗</span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-4 border-t border-[#202530] pt-6 font-mono text-xs text-[#9095A1]">
              <Button
                href="/contact#packages"
                variant="primary"
                size="lg"
                icon="→"
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                Book Website Package
              </Button>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex min-h-[44px] items-center text-[#9095A1] transition-colors hover:text-[#8B9BCB]"
              >
                {siteConfig.email}
              </a>
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="flex min-h-[44px] items-center text-[#8B9BCB] transition-colors hover:text-[#F2F2F0]"
              >
                Support: {siteConfig.supportEmail}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
