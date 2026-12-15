"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Sparkle,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import {
  packageCommercialNote,
  servicePackages,
  type PackageId,
} from "@/data/products";
import { HairlineRule, LuxuryReveal } from "@/components/motion/luxury-motion";
import { usePerformanceTier } from "@/components/motion/performance-provider";
import { FamousFashionHubFeature } from "@/components/project/famous-fashion-hub-showcase";
import { TaglineReveal } from "@/components/home/tagline-reveal";
import { PackageComparisonTable } from "@/components/home/package-comparison-table";
import { FaqSection } from "@/components/home/faq-section";
import {
  ProjectInquiryForm,
  type InquiryPackageChoice,
} from "@/components/inquiry/project-inquiry-form";
import { Button } from "@/components/ui/button";

const BENEFITS = [
  {
    index: "01",
    title: "Exact deliverables before you commit",
    detail:
      "Review page counts, features, revision rounds, and support terms up front so you never guess what your budget buys.",
  },
  {
    index: "02",
    title: "Full domain and data ownership",
    detail:
      "Your domain registration and business data stay in your name, with renewal costs and external subscriptions disclosed clearly.",
  },
  {
    index: "03",
    title: "Built for mobile speed and conversion",
    detail:
      "Every site is structured for clarity on phones and desktops, from retail storefronts to service business inquiry flows.",
  },
  {
    index: "04",
    title: "Reliable delivery and after launch support",
    detail:
      "Work progresses through agreed milestones with regular updates and 7 to 30 days of included bug support once live.",
  },
] as const;

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Requirement discussion and quotation",
    detail:
      "Share your goals via WhatsApp or the project form. We review your scope, confirm a realistic delivery timeline, and provide a clear written quote.",
  },
  {
    step: "02",
    title: "Design and development (50% advance)",
    detail:
      "Development begins once scope is approved and the 50% advance is received. You receive steady updates and structured revision rounds.",
  },
  {
    step: "03",
    title: "Handover and launch (50% final)",
    detail:
      "After final approval and the remaining 50% milestone payment, your website launches on your own domain with included bug support.",
  },
] as const;

export function StoryExperience() {
  const { scrollTo } = usePerformanceTier();
  const [selectedPackage, setSelectedPackage] =
    useState<InquiryPackageChoice>("super");
  const primaryHeroImage = siteConfig.project.images[0];

  function handleSelectPackageForInquiry(pkg: InquiryPackageChoice) {
    setSelectedPackage(pkg);
    scrollTo("#start-project");
  }

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="bg-[#000000] pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="editorial-fade-enter">
                <span className="caption-3 inline-flex items-center gap-2 rounded-lg border border-[#313131] bg-[#181818] px-3 py-1 text-[#8B9BCB]">
                  <span>{siteConfig.company}</span>
                  <span aria-hidden="true">·</span>
                  <span>Web & Digital Solutions Studio</span>
                </span>
              </div>

              <h1
                className="editorial-fade-enter heading-1 max-w-[680px] bg-gradient-to-r from-[#FFFFFF] to-[#9B9B9B] bg-clip-text text-transparent"
                style={{ animationDelay: "80ms" }}
              >
                Digital experiences and
                <br />
                websites built for
                <br />
                growing businesses
              </h1>

              <p
                className="editorial-fade-enter body-3 max-w-[680px] text-[#B0B0B0]"
                style={{ animationDelay: "140ms" }}
              >
                ASpread builds digital experiences, websites and custom
                solutions for businesses. Transparent packages starting at
                ₹5,000, clear scope before payment, and full ownership of your
                domain and data.
              </p>

              <div
                className="editorial-fade-enter flex flex-wrap items-center gap-4 pt-2"
                style={{ animationDelay: "200ms" }}
              >
                <Button
                  href="#start-project"
                  variant="primary"
                  size="md"
                  icon={<ArrowRight size={16} weight="bold" />}
                >
                  Start Your Project
                </Button>

                <Button href="#packages" variant="ghost" size="md">
                  Explore Packages
                </Button>
              </div>

              <p
                className="editorial-fade-enter caption-2 text-[#9B9B9B]"
                style={{ animationDelay: "260ms" }}
              >
                Famous Fashion Hub delivered in 3 days · First year domain
                included · Discovery before payment
              </p>
            </div>

            <div
              className="editorial-fade-enter lg:col-span-5"
              style={{ animationDelay: "220ms" }}
            >
              <div className="rounded-2xl border border-[#313131] bg-[#181818] p-2">
                <div className="relative aspect-[1422/748] w-full overflow-hidden rounded-lg border border-[#313131] bg-[#000000]">
                  <Image
                    src={primaryHeroImage.src}
                    alt={primaryHeroImage.alt}
                    width={primaryHeroImage.width}
                    height={primaryHeroImage.height}
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-2 py-3">
                  <div>
                    <p className="caption-3 text-[#F2F2F0]">
                      Famous Fashion Hub
                    </p>
                    <p className="caption-5 font-mono text-[#9B9B9B]">
                      famousfashionhub.in · Delivered in 3 days
                    </p>
                  </div>
                  <a
                    href={siteConfig.project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Famous Fashion Hub live website"
                    className="inline-flex rounded-lg border border-[#313131] bg-[#1F1F1F] p-2 text-[#8B9BCB] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#5268B8] hover:text-[#FFFFFF]"
                  >
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HairlineRule />

      {/* 2. PROBLEM TO SOLUTION & BENEFITS */}
      <section id="benefits" className="bg-[#181818] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
          <LuxuryReveal>
            <div className="max-w-2xl space-y-4">
              <p className="caption-3 text-[#8B9BCB]">Why ASpread</p>
              <h2 className="heading-2 text-[#F2F2F0]">
                Built to remove pricing guesswork and launch delays
              </h2>
              <p className="body-3 text-[#B0B0B0]">
                Businesses hesitate when packages hide recurring costs, domain
                ownership, or what happens after launch. ASpread keeps every
                deliverable written down from day one.
              </p>
            </div>
          </LuxuryReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {BENEFITS.map((benefit, idx) => (
              <LuxuryReveal key={benefit.index} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-[#313131] bg-[#1F1F1F] p-6 sm:p-8">
                  <p className="caption-3 font-mono text-[#8B9BCB]">
                    {benefit.index}
                  </p>
                  <h3 className="heading-6 mt-3 text-[#F2F2F0]">
                    {benefit.title}
                  </h3>
                  <p className="body-6 mt-3 text-[#B0B0B0]">{benefit.detail}</p>
                </div>
              </LuxuryReveal>
            ))}
          </div>
        </div>
      </section>

      <HairlineRule />

      {/* 3. MANDATORY TAGLINE REVEAL SECTION */}
      <TaglineReveal />

      <HairlineRule />

      {/* 4. FEATURED WORK (VERIFIED CLIENT PROJECT) */}
      <section id="selected-work" className="bg-[#181818] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <LuxuryReveal>
            <FamousFashionHubFeature />
          </LuxuryReveal>
        </div>
      </section>

      <HairlineRule />

      {/* 5. PACKAGES & PRICING */}
      <section
        id="packages"
        className="scroll-mt-24 bg-[#000000] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
          <LuxuryReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl space-y-3">
                <p className="caption-3 text-[#8B9BCB]">Packages & Pricing</p>
                <h2 className="heading-2 text-[#F2F2F0]">
                  Clear tiers for portfolios, growing brands, and commerce
                </h2>
                <p className="body-3 text-[#B0B0B0]">
                  Select a package to prefill your project inquiry, or request a
                  custom quotation after discussing your business goals.
                </p>
              </div>
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={() => handleSelectPackageForInquiry("custom")}
                icon={<ArrowRight size={16} weight="bold" />}
              >
                Request Custom Quotation
              </Button>
            </div>
          </LuxuryReveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {servicePackages.map((pkg, idx) => {
              const isRecommended = Boolean(pkg.recommended);
              return (
                <LuxuryReveal key={pkg.id} delay={idx * 0.06}>
                  <article
                    className={`flex h-full flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
                      isRecommended
                        ? "border-[#5268B8] bg-[#1F1F1F]"
                        : "border-[#313131] bg-[#181818]"
                    }`}
                  >
                    <div className="space-y-6">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="caption-4 font-mono text-[#8B9BCB]">
                            {pkg.index} · {pkg.tierLabel}
                          </p>
                          <h3 className="heading-4 mt-2 text-[#F2F2F0]">
                            {pkg.name}
                          </h3>
                        </div>

                        {pkg.badge && (
                          <span className="caption-3 inline-flex items-center gap-1 rounded-lg border border-[#5268B8] bg-[#272727] px-2 py-1 text-[#8B9BCB]">
                            <Sparkle
                              size={12}
                              weight="fill"
                              aria-hidden="true"
                            />
                            <span>{pkg.badge}</span>
                          </span>
                        )}
                      </div>

                      <div className="space-y-2">
                        <p className="heading-3 font-mono text-[#FFFFFF]">
                          {pkg.priceLabel}
                        </p>
                        <p className="caption-2 text-[#9B9B9B]">
                          {pkg.priceNote}
                        </p>
                        <p className="body-6 pt-1 text-[#B0B0B0]">
                          {pkg.audience}
                        </p>
                      </div>

                      <ul className="space-y-3">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-3">
                            <span
                              className={`mt-1 inline-flex shrink-0 rounded-sm p-1 ${
                                isRecommended
                                  ? "bg-[#272727] text-[#8B9BCB]"
                                  : "bg-[#1F1F1F] text-[#8B9BCB]"
                              }`}
                            >
                              <Check
                                size={12}
                                weight="bold"
                                aria-hidden="true"
                              />
                            </span>
                            <span className="body-6 text-[#F2F2F0]">
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-8">
                      <Button
                        type="button"
                        variant={isRecommended ? "primary" : "secondary"}
                        size="md"
                        onClick={() =>
                          handleSelectPackageForInquiry(pkg.id as PackageId)
                        }
                        icon={<ArrowRight size={16} weight="bold" />}
                        className="w-full"
                      >
                        {pkg.ctaLabel}
                      </Button>
                    </div>
                  </article>
                </LuxuryReveal>
              );
            })}
          </div>

          <LuxuryReveal>
            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#313131] bg-[#181818] p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="max-w-2xl space-y-2">
                <h3 className="heading-5 text-[#F2F2F0]">
                  Need custom workflows or mixed package features?
                </h3>
                <p className="body-6 text-[#B0B0B0]">
                  {packageCommercialNote}
                </p>
              </div>
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={() => handleSelectPackageForInquiry("custom")}
                icon={<ArrowRight size={16} weight="bold" />}
                className="shrink-0"
              >
                Get Custom Quote
              </Button>
            </div>
          </LuxuryReveal>
        </div>
      </section>

      <HairlineRule />

      {/* 6. DETAILED COMPARISON TABLE */}
      <section id="comparison" className="bg-[#181818] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
          <LuxuryReveal>
            <div className="max-w-2xl space-y-3">
              <p className="caption-3 text-[#8B9BCB]">Package Comparison</p>
              <h2 className="heading-3 text-[#F2F2F0]">
                Compare Base, Super, and Pro feature by feature
              </h2>
            </div>
          </LuxuryReveal>

          <LuxuryReveal>
            <PackageComparisonTable />
          </LuxuryReveal>
        </div>
      </section>

      <HairlineRule />

      {/* 7. HOW ASPREAD WORKS & RISK REVERSAL */}
      <section id="process" className="bg-[#000000] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
          <LuxuryReveal>
            <div className="max-w-2xl space-y-3">
              <p className="caption-3 text-[#8B9BCB]">
                Process & Payment Terms
              </p>
              <h2 className="heading-2 text-[#F2F2F0]">
                How projects move from discovery to launch
              </h2>
              <p className="body-3 text-[#B0B0B0]">
                Turnaround timelines are confirmed after reviewing your exact
                project requirements so delivery commitments stay honest and
                dependable.
              </p>
            </div>
          </LuxuryReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROCESS_STEPS.map((item, idx) => (
              <LuxuryReveal key={item.step} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-[#313131] bg-[#181818] p-6 sm:p-8">
                  <span className="caption-3 inline-block rounded-lg border border-[#313131] bg-[#1F1F1F] px-3 py-1 font-mono text-[#8B9BCB]">
                    Step {item.step}
                  </span>
                  <h3 className="heading-6 mt-4 text-[#F2F2F0]">
                    {item.title}
                  </h3>
                  <p className="body-6 mt-3 text-[#B0B0B0]">{item.detail}</p>
                </div>
              </LuxuryReveal>
            ))}
          </div>

          <LuxuryReveal>
            <div className="rounded-2xl border border-[#313131] bg-[#181818] p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={24}
                  className="mt-1 shrink-0 text-[#8B9BCB]"
                  aria-hidden="true"
                />
                <div className="space-y-4">
                  <h3 className="heading-5 text-[#F2F2F0]">
                    Scope protection and transparent ownership
                  </h3>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <p className="body-6 text-[#B0B0B0]">
                      Clients retain full ownership of their domain registration
                      and business data. Milestone billing can be arranged for
                      larger custom builds.
                    </p>
                    <p className="body-6 text-[#B0B0B0]">
                      Bug fixes are covered free during the included support
                      period. Additional requests outside the written scope are
                      quoted clearly before implementation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </LuxuryReveal>
        </div>
      </section>

      <HairlineRule />

      {/* 8. FAQ SECTION */}
      <section id="faq" className="bg-[#181818] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
          <LuxuryReveal>
            <div className="max-w-2xl space-y-3">
              <p className="caption-3 text-[#8B9BCB]">
                Frequently Asked Questions
              </p>
              <h2 className="heading-2 text-[#F2F2F0]">
                Answers on hosting, domains, payments, and support
              </h2>
            </div>
          </LuxuryReveal>

          <LuxuryReveal>
            <FaqSection />
          </LuxuryReveal>
        </div>
      </section>

      <HairlineRule />

      {/* 9. FINAL CTA & PROJECT INQUIRY */}
      <section
        id="start-project"
        className="scroll-mt-24 bg-[#000000] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
          <LuxuryReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl space-y-3">
                <p className="caption-3 text-[#8B9BCB]">Start Your Project</p>
                <h2 className="heading-2 text-[#F2F2F0]">
                  Discuss your requirements before paying a rupee
                </h2>
                <p className="body-3 text-[#B0B0B0]">
                  Send your brief below or connect directly on WhatsApp to get a
                  clear written quotation for Base, Super, Pro, or custom scope.
                </p>
              </div>
              <Button
                href={buildWhatsAppUrl(
                  "Hi ASpread, I would like to discuss starting a website project."
                )}
                external
                variant="secondary"
                size="md"
                icon={<WhatsappLogo size={18} weight="fill" />}
              >
                Chat on WhatsApp
              </Button>
            </div>
          </LuxuryReveal>

          <LuxuryReveal>
            <ProjectInquiryForm
              selectedPackage={selectedPackage}
              onPackageChange={setSelectedPackage}
            />
          </LuxuryReveal>
        </div>
      </section>
    </div>
  );
}
