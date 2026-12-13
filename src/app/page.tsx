import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { HairlineRule, LuxuryReveal } from "@/components/motion/luxury-motion";
import { FamousFashionHubFeature } from "@/components/project/famous-fashion-hub-showcase";

export default function HomePage() {
  return (
    <div>
      {/* 1. OPENING FULL-SCREEN EXPERIENCE */}
      <section className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-6xl flex-col justify-between px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16 lg:px-10">
        <div
          className="luxury-fade-enter flex items-center justify-between border-b border-[#202530] pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9095A1]"
          style={{ animationDelay: "60ms" }}
        >
          <span>{siteConfig.signature}</span>
          <a
            href={siteConfig.companyUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[#8B9BCB] transition-colors duration-200 hover:text-[#F2F2F0]"
          >
            {siteConfig.companyDomain} ↗
          </a>
        </div>

        <div className="my-auto py-16 sm:py-24">
          <div className="overflow-hidden">
            <h1
              style={{ animationDelay: "110ms" }}
              className="luxury-clip-enter text-[clamp(3.1rem,11.6vw,9.25rem)] font-medium leading-[0.9] tracking-[-0.048em] text-[#F2F2F0]"
            >
              {siteConfig.displayName}
            </h1>
          </div>

          <div className="mt-8 sm:mt-10">
            <HairlineRule immediate delay={0.22} />
          </div>

          <div className="mt-6 flex flex-col justify-between gap-6 sm:mt-8 sm:flex-row sm:items-center">
            <div className="overflow-hidden">
              <p
                style={{ animationDelay: "260ms" }}
                className="luxury-clip-enter text-[clamp(1.35rem,3.1vw,2.35rem)] font-normal tracking-[0.14em] uppercase text-[#8B9BCB]"
              >
                {siteConfig.company}
              </p>
            </div>

            <div
              style={{ animationDelay: "340ms" }}
              className="luxury-fade-enter flex items-center gap-6 font-mono text-xs uppercase tracking-[0.16em]"
            >
              <Link
                href="/work"
                className="luxury-link text-[#F2F2F0]"
              >
                Work
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/contact"
                className="luxury-link text-[#9095A1]"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>

        <div
          style={{ animationDelay: "420ms" }}
          className="luxury-fade-enter flex items-center justify-between pt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9095A1]"
        >
          <a
            href="#selected-work"
            className="inline-flex items-center gap-3 transition-colors duration-200 hover:text-[#F2F2F0]"
          >
            <span className="h-5 w-px bg-[#5268B8]" aria-hidden="true" />
            Selected Work
          </a>
          <span>{siteConfig.project.index}</span>
        </div>
      </section>

      {/* 2. SELECTED WORK — SINGLE CURATED FEATURE */}
      <section
        id="selected-work"
        className="border-t border-[#202530] bg-[#0D1016]/65 py-24 sm:py-32 lg:py-36"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <LuxuryReveal y={20}>
            <FamousFashionHubFeature />
          </LuxuryReveal>
        </div>
      </section>

      {/* 3. CONTACT SECTION — EXCEPTIONALLY SIMPLE */}
      <section className="border-t border-[#202530] bg-[#08090C]/85 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <LuxuryReveal y={18}>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B9BCB]">
                  Contact
                </p>
                <h2 className="mt-4 text-[clamp(2.25rem,5.2vw,4.35rem)] font-medium leading-[1.02] tracking-[-0.038em] text-[#F2F2F0]">
                  Have something in mind?
                </h2>
              </div>

              <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="luxury-link text-[clamp(1.25rem,2.6vw,1.85rem)] font-normal tracking-[-0.02em] text-[#F2F2F0]"
                >
                  {siteConfig.email}
                </a>
                <a
                  href={siteConfig.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="luxury-link font-mono text-xs tracking-[0.08em] text-[#9095A1]"
                >
                  {siteConfig.companyUrl} ↗
                </a>
              </div>
            </div>
          </LuxuryReveal>
        </div>
      </section>
    </div>
  );
}
