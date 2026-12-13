"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { LUXURY_EASE } from "@/components/motion/luxury-motion";

export function SiteHeader() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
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
          ? "border-b border-[#202530] bg-[#08090C]/88 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="luxury-fade-enter mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          aria-label={siteConfig.signature}
          className="group inline-flex items-center gap-3 text-sm tracking-tight text-[#F2F2F0]"
        >
          <Image
            src="/images/aspread-mark.png"
            alt=""
            width={20}
            height={20}
            priority
            className="h-4.5 w-4.5 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-medium tracking-[-0.02em]">{siteConfig.name}</span>
          <span aria-hidden="true" className="font-mono text-[11px] text-[#9095A1]/60">
            /
          </span>
          <Image
            src="/images/aspread-logo.png"
            alt={siteConfig.company}
            width={138}
            height={23}
            priority
            className="h-[13px] w-auto object-contain opacity-85 transition-opacity duration-300 group-hover:opacity-100"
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
                className={`relative px-4 py-2 text-[13px] tracking-[0.04em] transition-colors duration-200 ${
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
                    className="absolute inset-x-4 bottom-1 h-px bg-[#8B9BCB]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="luxury-mobile-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 items-center border border-[#202530] bg-[#0D1016] px-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2F2F0] transition-colors hover:border-[#5268B8] md:hidden"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile full-screen atmospheric drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="luxury-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="fixed inset-x-0 top-20 bottom-0 z-50 flex flex-col justify-between border-t border-[#202530] bg-[#08090C]/98 px-6 py-10 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile links" className="flex flex-col divide-y divide-[#202530]">
              {siteConfig.nav.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline justify-between py-6 text-3xl font-medium tracking-[-0.03em] text-[#F2F2F0]"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[#8B9BCB]">
                        0{idx + 1}
                      </span>
                      <span className={active ? "text-[#8B9BCB]" : ""}>{item.label}</span>
                    </span>
                    <span className="font-mono text-xs text-[#9095A1]">↗</span>
                  </Link>
                );
              })}
            </nav>

            <div className="space-y-3 border-t border-[#202530] pt-6 font-mono text-xs text-[#9095A1]">
              <Image
                src="/images/aspread-logo.png"
                alt={siteConfig.company}
                width={150}
                height={25}
                className="h-3.5 w-auto object-contain"
              />
              <a
                href={`mailto:${siteConfig.email}`}
                className="block text-[#9095A1] transition-colors hover:text-[#8B9BCB]"
              >
                {siteConfig.email}
              </a>
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="block text-[#8B9BCB] transition-colors hover:text-[#F2F2F0]"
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
