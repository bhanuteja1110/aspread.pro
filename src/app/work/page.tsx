import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { HairlineRule, LuxuryReveal } from "@/components/motion/luxury-motion";
import { WorkExhibitionPlate } from "@/components/project/famous-fashion-hub-showcase";
import { Button } from "@/components/ui/button";

const workTitle = `${siteConfig.project.displayName} — Work`;
const workDescription = `${siteConfig.project.displayName} (${siteConfig.project.url}) — featured digital commerce project built by ${siteConfig.company}, founded by ${siteConfig.founderName}.`;

export const metadata: Metadata = {
  title: workTitle,
  description: workDescription,
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.company,
    url: "/work",
    title: `${workTitle} — ${siteConfig.company}`,
    description: workDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${workTitle} — ${siteConfig.company}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${workTitle} — ${siteConfig.company}`,
    description: workDescription,
    images: [
      {
        url: "/twitter-image",
        width: 1200,
        height: 630,
        alt: `${workTitle} — ${siteConfig.company}`,
      },
    ],
  },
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
            <div className="mt-5 flex items-center">
              <Image
                src="/images/aspread-logo.png"
                alt={siteConfig.company}
                width={138}
                height={23}
                className="h-3.5 w-auto object-contain"
              />
            </div>
          </div>

          <Button
            href={siteConfig.project.url}
            external
            variant="secondary"
            size="md"
            icon="↗"
          >
            {siteConfig.project.url}
          </Button>
        </div>
      </LuxuryReveal>

      <div className="my-12">
        <HairlineRule immediate delay={0.1} />
      </div>

      <LuxuryReveal immediate delay={0.12}>
        <section
          aria-labelledby="case-study-overview"
          className="mb-12 flex flex-col justify-between gap-4 border-b border-[#202530] pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl space-y-2.5">
            <h2
              id="case-study-overview"
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B9BCB]"
            >
              Case Study · Custom E-Commerce Storefront
            </h2>
            <p className="text-sm leading-relaxed text-[#9095A1] sm:text-base">
              Built by {siteConfig.company} ({siteConfig.founderName}),{" "}
              {siteConfig.project.displayName} is a custom storefront and
              product catalog experience launched with full custom domain
              configuration at {siteConfig.project.domain}.
            </p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9095A1]">
            Storefront · Catalog · Domain
          </span>
        </section>
      </LuxuryReveal>

      {/* Genuine live storefront previews */}
      <div className="space-y-10 sm:space-y-14">
        <LuxuryReveal immediate delay={0.14}>
          <WorkExhibitionPlate
            src={heroShot.src}
            alt={heroShot.alt}
            width={heroShot.width}
            height={heroShot.height}
            caption="01 / Storefront Experience"
            priority
          />
        </LuxuryReveal>

        <LuxuryReveal y={20}>
          <WorkExhibitionPlate
            src={catalogShot.src}
            alt={catalogShot.alt}
            width={catalogShot.width}
            height={catalogShot.height}
            caption="02 / Product Catalog"
          />
        </LuxuryReveal>
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#202530] pt-10">
        <Button href="/" variant="ghost" size="md">
          ← Return Home
        </Button>

        <Button href="/contact#packages" variant="primary" size="md" icon="→">
          Have something in mind?
        </Button>
      </div>
    </article>
  );
}
