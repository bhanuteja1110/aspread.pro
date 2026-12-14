"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { siteConfig } from "@/data/site";
import { servicePackages } from "@/data/products";
import { HairlineRule, LUXURY_EASE, LuxuryReveal } from "@/components/motion/luxury-motion";
import { usePerformanceTier } from "@/components/motion/performance-provider";
import { FamousFashionHubFeature } from "@/components/project/famous-fashion-hub-showcase";
import { RazorpayCheckout } from "@/components/payment/razorpay-checkout";
import { Button } from "@/components/ui/button";
import { HeroKineticStage } from "@/components/home/hero-kinetic-stage";

const TENSION_BEATS = [
  {
    index: "01",
    label: "Speed & Clarity",
    headline: "Slow sites lose conviction before the story starts.",
    detail:
      "Heavy templates and cluttered layouts stall on phones and weaken buyer confidence before visitors reach your offer.",
    metric: "Instant Load",
    contrast: "Fluid on both mobile and desktop",
  },
  {
    index: "02",
    label: "Brand Distinction",
    headline: "Cookie-cutter pages hide real craft.",
    detail:
      "When every business looks identical, founders end up competing on price instead of brand authority.",
    metric: "Tailored Build",
    contrast: "Editorial typography & bespoke design",
  },
  {
    index: "03",
    label: "Direct Revenue",
    headline: "Manual payment links break momentum.",
    detail:
      "Sending prospects to external forms or disconnected links creates unnecessary drop-off right when intent peaks.",
    metric: "Direct Pay",
    contrast: "Integrated Razorpay checkout",
  },
] as const;

const BUILD_CHAPTERS = [
  {
    index: "01",
    title: "Custom Design & Performance",
    summary:
      "Tailored interfaces engineered for crisp typography, fluid motion, and responsive speed across phones, tablets, and desktops.",
    specs: [
      "Mobile-first experience",
      "Custom brand typography",
      "Optimized assets & speed",
    ],
    highlight: "aspread.pro · Crafted for speed, clarity, and lasting brand trust.",
  },
  {
    index: "02",
    title: "Domain & Search Visibility",
    summary:
      "Complete custom domain connection paired with clean search metadata so clients find your brand directly on Google.",
    specs: [
      "Custom domain setup",
      "Search & social previews",
      "Clean site structure",
    ],
    highlight: "yourbrand.com · Connected, SSL-secured, and ready for indexing.",
  },
  {
    index: "03",
    title: "Integrated Online Payments",
    summary:
      "Seamless Razorpay checkout built directly into your website so customers can book packages or buy products effortlessly.",
    specs: [
      "UPI, Cards & NetBanking",
      "Instant order confirmation",
      "Verified payment receipts",
    ],
    highlight: "Checkout · Accept payments directly on your own domain.",
  },
] as const;

export function StoryExperience() {
  const { allowRichMotion, scrollTo } = usePerformanceTier();

  // Act I subtle hero depth scrub (desktop only)
  const act1Ref = useRef<HTMLElement>(null);
  const { scrollYProgress: act1Progress } = useScroll({
    target: act1Ref,
    offset: ["start start", "end start"],
  });
  const heroTitleY = useTransform(
    act1Progress,
    [0, 1],
    allowRichMotion ? [0, -34] : [0, 0]
  );
  const heroOpacity = useTransform(
    act1Progress,
    [0, 0.85],
    allowRichMotion ? [1, 0.28] : [1, 1]
  );

  // Act II pinned desktop scrollytelling (gracefully falls back to vertical stack on mobile)
  const act2Ref = useRef<HTMLElement>(null);
  const { scrollYProgress: act2Progress } = useScroll({
    target: act2Ref,
    offset: ["start start", "end end"],
  });
  const [activeBeat, setActiveBeat] = useState(0);

  useMotionValueEvent(act2Progress, "change", (latest) => {
    if (!allowRichMotion) return;
    const next = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2;
    if (next !== activeBeat) {
      setActiveBeat(next);
    }
  });

  // Act III scroll-synced + interactive build breakdown
  const act3Ref = useRef<HTMLElement>(null);
  const { scrollYProgress: act3Progress } = useScroll({
    target: act3Ref,
    offset: ["start center", "end center"],
  });
  const [activeChapter, setActiveChapter] = useState(0);
  const [chapterLockedByUser, setChapterLockedByUser] = useState(false);

  useMotionValueEvent(act3Progress, "change", (latest) => {
    if (!allowRichMotion || chapterLockedByUser) return;
    const next = latest < 0.36 ? 0 : latest < 0.7 ? 1 : 2;
    if (next !== activeChapter) {
      setActiveChapter(next);
    }
  });

  const currentBeat = TENSION_BEATS[activeBeat];
  const currentChapter = BUILD_CHAPTERS[activeChapter];

  return (
    <div>
      {/* =====================================================================
          ACT I — THE HOOK (HERO)
          ===================================================================== */}
      <section
        ref={act1Ref}
        className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-6xl flex-col justify-between overflow-hidden px-5 pt-8 pb-12 sm:min-h-[calc(100svh-5rem)] sm:px-8 sm:pt-12 sm:pb-16 lg:px-10"
      >
        <HeroKineticStage />

        <div
          className="luxury-fade-enter relative z-10 flex items-center justify-between gap-4 border-b border-[#202530] pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9095A1]"
          style={{ animationDelay: "50ms" }}
        >
          <span>{siteConfig.founderLine}</span>
          <a
            href={siteConfig.companyUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center text-[#8B9BCB] transition-colors duration-200 hover:text-[#F2F2F0]"
          >
            {siteConfig.companyDomain} ↗
          </a>
        </div>

        <motion.div
          style={allowRichMotion ? { y: heroTitleY, opacity: heroOpacity } : undefined}
          className="relative z-10 my-auto py-12 sm:py-20"
        >
          <p
            style={{ animationDelay: "70ms" }}
            className="luxury-fade-enter font-mono text-[11px] uppercase tracking-[0.22em] text-[#8B9BCB]"
          >
            Digital Product & Commerce Studio
          </p>

          <div className="mt-5 overflow-hidden">
            <h1
              style={{ animationDelay: "110ms" }}
              className="luxury-clip-enter"
            >
              <span className="sr-only">
                {siteConfig.company} — Digital Products &amp; Technology by{" "}
                {siteConfig.founderName}
              </span>
              <Image
                src="/images/aspread-logo.png"
                alt={siteConfig.company}
                width={696}
                height={114}
                priority
                className="h-10 w-auto object-contain sm:h-16 md:h-20 lg:h-24"
              />
            </h1>
          </div>

          <div className="mt-7 sm:mt-9">
            <HairlineRule immediate delay={0.18} />
          </div>

          <div className="mt-7 flex flex-col justify-between gap-8 lg:mt-9 lg:flex-row lg:items-end">
            <div className="max-w-xl space-y-3">
              <p
                style={{ animationDelay: "220ms" }}
                className="luxury-fade-enter text-[clamp(1.2rem,2.4vw,1.65rem)] font-medium leading-[1.28] tracking-[-0.025em] text-[#F2F2F0]"
              >
                {siteConfig.company}, founded by {siteConfig.founderName}, builds
                custom websites, domain setups, and payment integrations for
                businesses.
              </p>
              <p
                style={{ animationDelay: "260ms" }}
                className="luxury-fade-enter font-mono text-xs uppercase tracking-[0.2em] text-[#9095A1]"
              >
                {siteConfig.companyDomain} · Custom Builds from ₹6,000
              </p>
            </div>

            <div
              style={{ animationDelay: "320ms" }}
              className="luxury-fade-enter flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <Button href="#selected-work" variant="primary" size="lg" icon="→">
                Explore Work
              </Button>
              <Button href="#packages" variant="secondary" size="lg" icon="→">
                View Packages
              </Button>
            </div>
          </div>
        </motion.div>

        <div
          style={{ animationDelay: "380ms" }}
          className="luxury-fade-enter relative z-10 flex items-center justify-between pt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9095A1]"
        >
          <a
            href="#act-tension"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#act-tension");
            }}
            className="inline-flex min-h-[44px] items-center gap-3 transition-colors duration-200 hover:text-[#F2F2F0]"
          >
            <span className="h-5 w-px bg-[#5268B8]" aria-hidden="true" />
            Begin Story
          </a>
          <span>01 / 04</span>
        </div>
      </section>

      {/* =====================================================================
          ACT II — THE PROBLEM & TENSION
          Desktop: Pinned CSS sticky stage + scroll-driven beats
          Mobile: Touch-friendly vertical card flow (zero scroll trapping)
          ===================================================================== */}
      <section
        id="act-tension"
        ref={act2Ref}
        className="border-t border-[#202530] bg-[#0D1016]/70 lg:min-h-[205vh]"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:sticky lg:top-20 lg:flex lg:min-h-[calc(100svh-5rem)] lg:items-center lg:px-10 lg:py-16">
          <div className="w-full space-y-10">
            <div className="flex flex-col justify-between gap-4 border-b border-[#202530] pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8B9BCB]">
                  Why ASpread
                </p>
                <h2 className="mt-3 text-[clamp(1.85rem,4.4vw,3.35rem)] font-medium leading-[1.03] tracking-[-0.036em] text-[#F2F2F0]">
                  Why most brand websites stall before launch.
                </h2>
              </div>

              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9095A1]">
                02 / 04
              </span>
            </div>

            {/* Desktop interactive/scroll-scrubbed stage */}
            <div className="hidden gap-8 lg:grid lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-between gap-3 lg:col-span-5">
                {TENSION_BEATS.map((beat, idx) => {
                  const active = idx === activeBeat;
                  return (
                    <button
                      key={beat.index}
                      type="button"
                      onClick={() => setActiveBeat(idx)}
                      className={`rounded-[4px] border p-5 text-left transition-colors duration-300 ${
                        active
                          ? "border-[#5268B8] bg-[#141821]"
                          : "border-[#202530] bg-[#08090C]/70 opacity-65 hover:opacity-95"
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
                        <span className={active ? "text-[#8B9BCB]" : "text-[#9095A1]"}>
                          {beat.index} / {beat.label}
                        </span>
                        <span className="text-[#9095A1]">{beat.metric}</span>
                      </div>
                      <p className="mt-2.5 text-base font-medium tracking-[-0.02em] text-[#F2F2F0]">
                        {beat.headline}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col justify-between rounded-[4px] border border-[#202530] bg-[#08090C] p-8 lg:col-span-7">
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B9BCB]">
                    <span>Scene {currentBeat.index}</span>
                    <span>{currentBeat.metric}</span>
                  </div>
                  <div className="h-px w-full overflow-hidden bg-[#202530]">
                    <motion.div
                      className="h-full origin-left bg-[#5268B8]"
                      style={
                        allowRichMotion
                          ? { scaleX: act2Progress }
                          : { scaleX: (activeBeat + 1) / TENSION_BEATS.length }
                      }
                    />
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentBeat.index}
                    initial={{ opacity: 0, y: 12, clipPath: "inset(0 0 12% 0)" }}
                    animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.36, ease: LUXURY_EASE }}
                    className="my-auto py-8"
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#9095A1]">
                      {currentBeat.label}
                    </p>
                    <h3 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#F2F2F0]">
                      {currentBeat.headline}
                    </h3>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-[#9095A1]">
                      {currentBeat.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center justify-between border-t border-[#202530] pt-5 font-mono text-xs text-[#8B9BCB]">
                  <span>ASpread Standard</span>
                  <span>{currentBeat.contrast}</span>
                </div>
              </div>
            </div>

            {/* Mobile & Tablet clean vertical flow (no pinned scroll trap) */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:hidden">
              {TENSION_BEATS.map((beat) => (
                <LuxuryReveal key={beat.index} y={14}>
                  <div className="flex h-full flex-col justify-between rounded-[4px] border border-[#202530] bg-[#08090C] p-5">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#8B9BCB]">
                        <span>{beat.index} / {beat.label}</span>
                        <span className="text-[#9095A1]">{beat.metric}</span>
                      </div>
                      <h3 className="mt-3 text-lg font-medium tracking-[-0.02em] text-[#F2F2F0]">
                        {beat.headline}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#9095A1]">
                        {beat.detail}
                      </p>
                    </div>
                    <p className="mt-5 border-t border-[#202530] pt-3 font-mono text-[11px] text-[#8B9BCB]">
                      {beat.contrast}
                    </p>
                  </div>
                </LuxuryReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT III — THE BUILD / MAGIC OF ASPREAD
          ===================================================================== */}
      <section
        id="act-build"
        ref={act3Ref}
        className="border-t border-[#202530] bg-[#08090C]/90 py-20 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <LuxuryReveal y={16}>
            <div className="flex flex-col justify-between gap-4 border-b border-[#202530] pb-8 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8B9BCB]">
                  How ASpread Ships
                </p>
                <h2 className="mt-3 text-[clamp(1.85rem,4.4vw,3.35rem)] font-medium leading-[1.03] tracking-[-0.036em] text-[#F2F2F0]">
                  From domain to live payments in three clear stages.
                </h2>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9095A1]">
                03 / 04
              </span>
            </div>
          </LuxuryReveal>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Step selector rail */}
            <div className="space-y-3 lg:col-span-5">
              {BUILD_CHAPTERS.map((chapter, idx) => {
                const active = idx === activeChapter;
                return (
                  <motion.button
                    key={chapter.index}
                    type="button"
                    whileTap={{ scale: 0.985 }}
                    onClick={() => {
                      setChapterLockedByUser(true);
                      setActiveChapter(idx);
                    }}
                    className={`flex min-h-[44px] w-full flex-col rounded-[4px] border p-5 text-left transition-colors duration-200 ${
                      active
                        ? "border-[#5268B8] bg-[#141821]"
                        : "border-[#202530] bg-[#0D1016] hover:border-[#5268B8]/55"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
                      <span className={active ? "text-[#8B9BCB]" : "text-[#9095A1]"}>
                        Stage {chapter.index}
                      </span>
                      <span className="text-[#9095A1]">
                        {active ? "Active" : "Inspect →"}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-medium tracking-[-0.02em] text-[#F2F2F0]">
                      {chapter.title}
                    </h3>
                  </motion.button>
                );
              })}

              {/* Package summary pills */}
              <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3 lg:grid-cols-2">
                {servicePackages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="rounded-[4px] border border-[#202530] bg-[#0D1016] p-4 last:col-span-2 sm:last:col-span-1 lg:last:col-span-2"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8B9BCB]">
                      Option {pkg.index}
                    </p>
                    <p className="mt-1 font-mono text-lg font-medium text-[#F2F2F0]">
                      {pkg.priceLabel}
                    </p>
                    <p className="mt-1 text-xs text-[#9095A1]">{pkg.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive synchronized visual breakdown stage */}
            <div className="flex flex-col justify-between rounded-[4px] border border-[#202530] bg-[#0D1016] p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#9095A1]">
                  <span className="text-[#8B9BCB]">
                    Process · {currentChapter.index} / 03
                  </span>
                  <span>{siteConfig.companyDomain}</span>
                </div>

                {/* Synchronized stage progress hairline */}
                <div className="mt-3 h-px w-full overflow-hidden bg-[#202530]">
                  <motion.div
                    animate={{
                      scaleX: (activeChapter + 1) / BUILD_CHAPTERS.length,
                    }}
                    transition={{ duration: 0.42, ease: LUXURY_EASE }}
                    style={{ transformOrigin: "left center" }}
                    className="h-full w-full bg-[#8B9BCB]"
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentChapter.index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.32, ease: LUXURY_EASE }}
                  className="my-8 space-y-6"
                >
                  <h3 className="text-[clamp(1.5rem,3vw,2.25rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F2F2F0]">
                    {currentChapter.title}
                  </h3>

                  <p className="text-base leading-relaxed text-[#9095A1]">
                    {currentChapter.summary}
                  </p>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {currentChapter.specs.map((spec) => (
                      <div
                        key={spec}
                        className="rounded-[2px] border border-[#202530] bg-[#08090C] px-3.5 py-3 font-mono text-[11px] text-[#F2F2F0]"
                      >
                        {spec}
                      </div>
                    ))}
                  </div>

                  <div className="rounded-[2px] border border-[#202530] bg-[#08090C] px-4 py-3 font-mono text-xs text-[#8B9BCB]">
                    {currentChapter.highlight}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#202530] pt-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9095A1]">
                  Ready to launch yours?
                </span>
                <Button href="#packages" variant="primary" size="md" icon="→">
                  Choose a Package
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT IV — PROOF & FINALE
          ===================================================================== */}
      <section
        id="selected-work"
        className="scroll-mt-20 border-t border-[#202530] bg-[#0D1016]/65 py-20 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="mb-8 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#8B9BCB]">
            <span>Selected Work</span>
            <span className="text-[#9095A1]">04 / 04</span>
          </div>
          <LuxuryReveal y={18}>
            <FamousFashionHubFeature />
          </LuxuryReveal>
        </div>
      </section>

      {/* CLOSING CTA & RAZORPAY PACKAGE CHECKOUT */}
      <section
        id="packages"
        className="scroll-mt-20 border-t border-[#202530] bg-[#08090C]/90 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <LuxuryReveal y={16}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B9BCB]">
                  Contact & Booking
                </p>
                <h2 className="mt-4 text-[clamp(2.2rem,5.2vw,4.35rem)] font-medium leading-[1.02] tracking-[-0.038em] text-[#F2F2F0]">
                  Have something in mind?
                </h2>
              </div>

              <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="luxury-link min-h-[44px] text-[clamp(1.2rem,2.6vw,1.8rem)] font-normal tracking-[-0.02em] text-[#F2F2F0]"
                >
                  {siteConfig.email}
                </a>
                <div className="flex flex-col items-start gap-1 lg:items-end">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9095A1]">
                    Support
                  </span>
                  <a
                    href={`mailto:${siteConfig.supportEmail}`}
                    className="luxury-link min-h-[44px] font-mono text-sm tracking-[0.04em] text-[#8B9BCB]"
                  >
                    {siteConfig.supportEmail}
                  </a>
                </div>
              </div>
            </div>
          </LuxuryReveal>

          <LuxuryReveal y={16} delay={0.06}>
            <div className="mt-12">
              <RazorpayCheckout />
            </div>
          </LuxuryReveal>
        </div>
      </section>
    </div>
  );
}
