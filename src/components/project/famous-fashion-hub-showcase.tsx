"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/data/site";
import { LUXURY_EASE } from "@/components/motion/luxury-motion";

export function FamousFashionHubFeature() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [allowParallax, setAllowParallax] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) setAllowParallax(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], allowParallax ? [12, -12] : [0, 0]);
  const primaryImage = siteConfig.project.images[0];

  return (
    <div ref={containerRef} className="space-y-10 sm:space-y-14">
      <div className="flex flex-col justify-between gap-6 border-b border-[#202530] pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8B9BCB]">
            {siteConfig.project.eyebrow}
          </p>
          <h2 className="mt-4 text-[clamp(2.2rem,5.5vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[#F2F2F0]">
            {siteConfig.project.name}
          </h2>
        </div>

        <div className="flex flex-col items-start gap-3 lg:items-end">
          <a
            href={siteConfig.project.url}
            target="_blank"
            rel="noreferrer"
            className="luxury-link font-mono text-xs tracking-[0.06em] text-[#9095A1]"
          >
            {siteConfig.project.url}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      {/* Curated editorial storefront frame matching natural 1422x748 aspect */}
      <Link
        href="/work"
        aria-label={`Explore ${siteConfig.project.displayName} project`}
        className="group relative block overflow-hidden rounded-[4px] border border-[#202530] bg-[#141821] p-2.5 transition-colors duration-500 hover:border-[#5268B8]/70 sm:p-4"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8B9BCB]/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        <motion.div
          style={{ y: parallaxY }}
          className="relative aspect-[1422/748] w-full overflow-hidden rounded-[2px] border border-[#202530]/80 bg-[#0D1016]"
        >
          <Image
            src={primaryImage.src}
            alt={primaryImage.alt}
            fill
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.014]"
          />
        </motion.div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-1 pb-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9095A1]">
            {siteConfig.project.domain}
          </span>

          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] text-[#F2F2F0] transition-colors duration-300 group-hover:text-[#8B9BCB]">
            Explore Project
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </div>
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <Link
          href="/work"
          className="inline-flex items-center gap-3 border border-[#202530] bg-[#0D1016] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F2F2F0] transition-all duration-300 hover:border-[#5268B8] hover:bg-[#141821] hover:text-[#8B9BCB]"
        >
          Explore Project
          <span aria-hidden="true">→</span>
        </Link>

        <a
          href={siteConfig.project.url}
          target="_blank"
          rel="noreferrer"
          className="luxury-link font-mono text-xs uppercase tracking-[0.12em] text-[#9095A1]"
        >
          Visit {siteConfig.project.domain} ↗
        </a>
      </div>
    </div>
  );
}

export function WorkExhibitionPlate({
  src,
  alt,
  caption,
  priority = false,
}: {
  src: string;
  alt: string;
  caption: string;
  priority?: boolean;
}) {
  return (
    <motion.figure
      initial={false}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.45, ease: LUXURY_EASE }}
      className="group overflow-hidden rounded-[4px] border border-[#202530] bg-[#141821] p-2.5 transition-colors duration-500 hover:border-[#5268B8]/60 sm:p-4"
    >
      <div className="relative aspect-[1422/748] w-full overflow-hidden rounded-[2px] border border-[#202530]/80 bg-[#0D1016]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.012]"
        />
      </div>
      <figcaption className="mt-3.5 flex items-center justify-between px-1 pb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9095A1]">
        <span>{caption}</span>
        <span className="text-[#8B9BCB]/80">{siteConfig.project.domain}</span>
      </figcaption>
    </motion.figure>
  );
}
