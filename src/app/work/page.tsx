import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { HairlineRule, LuxuryReveal } from "@/components/motion/luxury-motion";
import { WorkExhibitionPlate } from "@/components/project/famous-fashion-hub-showcase";

export const metadata: Metadata = {
  title: `${siteConfig.project.displayName} — Work`,
  description: `${siteConfig.project.displayName} (${siteConfig.project.url}) — ${siteConfig.signature}.`,
};

export default function WorkPage() {
  const [heroShot, catalogShot] = siteConfig.project.images;

  return (
    <article className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
      <LuxuryReveal immediate>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="luxury-link font-mono text-xs uppercase tracking-[0.14em] text-[#9095A1]"
          >
            ← Back to Home
          </Link>

          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B9BCB]">
            {siteConfig.project.eyebrow}
          </span>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <h1 className="text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.045em] text-[#F2F2F0]">
              {siteConfig.project.name}
            </h1>
            <div className="mt-5 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#9095A1]">
              <span>{siteConfig.name}</span>
              <span aria-hidden="true">×</span>
              <Image
                src="/images/aspread-logo.png"
                alt={siteConfig.company}
                width={138}
                height={23}
                className="h-3.5 w-auto object-contain"
              />
            </div>
          </div>

          <a
            href={siteConfig.project.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-3 border border-[#202530] bg-[#0D1016] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F2F2F0] transition-all duration-300 hover:border-[#5268B8] hover:bg-[#141821] hover:text-[#8B9BCB]"
          >
            {siteConfig.project.url}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </LuxuryReveal>

      <div className="my-12">
        <HairlineRule immediate delay={0.1} />
      </div>

      {/* Genuine live storefront previews */}
      <div className="space-y-10 sm:space-y-14">
        <LuxuryReveal immediate delay={0.14}>
          <WorkExhibitionPlate
            src={heroShot.src}
            alt={heroShot.alt}
            caption="01 / Storefront Experience"
            priority
          />
        </LuxuryReveal>

        <LuxuryReveal y={20}>
          <WorkExhibitionPlate
            src={catalogShot.src}
            alt={catalogShot.alt}
            caption="02 / Product Catalog"
          />
        </LuxuryReveal>
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[#202530] pt-10">
        <Link
          href="/"
          className="luxury-link font-mono text-xs uppercase tracking-[0.14em] text-[#9095A1]"
        >
          ← Return Home
        </Link>

        <Link
          href="/contact"
          className="luxury-link font-mono text-xs uppercase tracking-[0.14em] text-[#F2F2F0]"
        >
          Have something in mind? →
        </Link>
      </div>
    </article>
  );
}
