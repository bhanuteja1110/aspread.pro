"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { siteConfig } from "@/data/site";
import { EDITORIAL_EASE } from "@/components/motion/luxury-motion";
import { usePerformanceTier } from "@/components/motion/performance-provider";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const pathname = usePathname();
  const { prefersReducedMotion, scrollTo } = usePerformanceTier();
  const [mobileOpen, setMobileOpen] = useState(false);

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
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  function handleNavClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      scrollTo(href.slice(1));
    }
    setMobileOpen(false);
  }

  return (
    <>
      <header className="sticky top-4 z-40 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full items-center justify-between gap-4 rounded-2xl border border-[#313131] bg-[#181818]/85 p-2 backdrop-blur-md md:w-fit">
          <Link
            href="/"
            aria-label={siteConfig.company}
            className="inline-flex items-center gap-2 rounded-lg px-2 py-2 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-85"
          >
            <Image
              src="/images/aspread-mark.png"
              alt=""
              width={20}
              height={20}
              priority
              className="h-4 w-4 object-contain"
            />
            <Image
              src="/images/aspread-logo.png"
              alt={siteConfig.company}
              width={138}
              height={23}
              priority
              className="h-3 w-auto object-contain"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {siteConfig.nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`title-4 rounded-lg px-3 py-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active
                      ? "bg-[#272727] text-[#FFFFFF]"
                      : "text-[#B0B0B0] hover:bg-[#1F1F1F] hover:text-[#F2F2F0]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <Button
              href={pathname === "/" ? "#start-project" : "/#start-project"}
              variant="primary"
              size="sm"
              icon={<ArrowRight size={14} weight="bold" />}
            >
              Start Your Project
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="aspread-mobile-menu"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#313131] bg-[#1F1F1F] text-[#F2F2F0] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#5268B8] active:scale-[0.98] md:hidden"
          >
            <span className="relative flex h-4 w-4 flex-col items-center justify-center">
              <span
                className={`block h-0.5 w-4 bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileOpen ? "translate-y-0 rotate-45" : "-translate-y-1"
                }`}
              />
              <span
                className={`block h-0.5 w-4 bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileOpen ? "-translate-y-0.5 -rotate-45" : "translate-y-1"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="aspread-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-30 flex flex-col justify-between overflow-y-auto bg-[#000000]/95 px-6 pt-24 pb-8 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile links" className="flex flex-col gap-2">
              {siteConfig.nav.map((item, idx) => {
                const active = isActive(item.href);
                const delay = prefersReducedMotion
                  ? 0
                  : Math.min(idx * 0.06, 0.4);
                return (
                  <motion.div
                    key={item.href}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 24 }
                    }
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 1, y: 0 }
                    }
                    transition={{
                      duration: 0.5,
                      delay,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        active
                          ? "border-[#5268B8] bg-[#1F1F1F] text-[#FFFFFF]"
                          : "border-[#313131] bg-[#181818] text-[#F2F2F0]"
                      }`}
                    >
                      <span className="heading-5">{item.label}</span>
                      <ArrowUpRight
                        size={18}
                        className="text-[#8B9BCB]"
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }
              }
              animate={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
              }
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : 0.24,
                ease: EDITORIAL_EASE,
              }}
              className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#313131] bg-[#181818] p-4"
            >
              <Button
                href={pathname === "/" ? "#start-project" : "/#start-project"}
                variant="primary"
                size="md"
                onClick={() => setMobileOpen(false)}
                icon={<ArrowRight size={16} weight="bold" />}
                className="w-full"
              >
                Start Your Project
              </Button>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="caption-1 flex items-center justify-between rounded-lg border border-[#313131] bg-[#1F1F1F] px-3 py-2 text-[#8B9BCB]"
              >
                <span>WhatsApp {siteConfig.whatsappNumber}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="caption-2 px-1 text-[#B0B0B0]"
              >
                {siteConfig.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
