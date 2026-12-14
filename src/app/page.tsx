import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { HairlineRule, LuxuryReveal } from "@/components/motion/luxury-motion";
import { FamousFashionHubFeature } from "@/components/project/famous-fashion-hub-showcase";
import { RazorpayCheckout } from "@/components/payment/razorpay-checkout";

export default function HomePage() {
  return (
    <div>
      {/* 1. OPENING FULL-SCREEN EXPERIENCE */}
      <section className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-6xl flex-col justify-between px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16 lg:px-10">
        <div
          className="luxury-fade-enter flex items-center justify-between border-b border-[#202530] pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9095A1]"
          style={{ animationDelay: "60ms" }}
        >
          <span>{siteConfig.founderLine}</span>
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
              className="luxury-clip-enter"
            >
              <Image
                src="/images/aspread-logo.png"
                alt={siteConfig.company}
                width={696}
                height={114}
                priority
                className="h-11 w-auto object-contain sm:h-16 md:h-20 lg:h-24"
              />
            </h1>
          </div>

          <div className="mt-8 sm:mt-10">
            <HairlineRule immediate delay={0.22} />
          </div>

          <div className="mt-7 flex flex-col justify-between gap-7 sm:mt-9 sm:flex-row sm:items-center">
            <div className="overflow-hidden">
              <p
                style={{ animationDelay: "260ms" }}
                className="luxury-clip-enter font-mono text-xs uppercase tracking-[0.22em] text-[#8B9BCB]"
              >
                {siteConfig.companyDomain}
              </p>
            </div>

            <div
              style={{ animationDelay: "340ms" }}
              className="luxury-fade-enter flex items-center gap-6 font-mono text-xs uppercase tracking-[0.16em]"
            >
              <Link href="/work" className="luxury-link text-[#F2F2F0]">
                Work
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/contact" className="luxury-link text-[#9095A1]">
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

              <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:items-end">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="luxury-link text-[clamp(1.25rem,2.6vw,1.85rem)] font-normal tracking-[-0.02em] text-[#F2F2F0]"
                >
                  {siteConfig.email}
                </a>
                <div className="flex flex-col items-start gap-1.5 lg:items-end">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9095A1]">
                    Support
                  </span>
                  <a
                    href={`mailto:${siteConfig.supportEmail}`}
                    className="luxury-link font-mono text-sm tracking-[0.04em] text-[#8B9BCB]"
                  >
                    {siteConfig.supportEmail}
                  </a>
                </div>
              </div>
            </div>
          </LuxuryReveal>

          <LuxuryReveal y={18} delay={0.08}>
            <div className="mt-14">
              <RazorpayCheckout />
            </div>
          </LuxuryReveal>
        </div>
      </section>
    </div>
  );
}
