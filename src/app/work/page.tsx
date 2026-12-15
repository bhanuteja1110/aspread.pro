import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "@phosphor-icons/react/dist/ssr";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { HairlineRule, LuxuryReveal } from "@/components/motion/luxury-motion";
import { WorkExhibitionPlate } from "@/components/project/famous-fashion-hub-showcase";
import { Button } from "@/components/ui/button";

const workTitle = `${siteConfig.project.displayName} · Case Study`;
const workDescription = `${siteConfig.project.displayName} (${siteConfig.project.url}) built and delivered in 3 days by ${siteConfig.company}.`;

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
    title: `${workTitle} · ${siteConfig.company}`,
    description: workDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${workTitle} · ${siteConfig.company}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${workTitle} · ${siteConfig.company}`,
    description: workDescription,
    images: [
      {
        url: "/twitter-image",
        width: 1200,
        height: 630,
        alt: `${workTitle} · ${siteConfig.company}`,
      },
    ],
  },
};

export default function WorkPage() {
  const [heroShot, catalogShot] = siteConfig.project.images;

  return (
    <article className="bg-[#000000] py-12 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <LuxuryReveal immediate>
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/"
                className="title-4 inline-flex items-center gap-2 text-[#B0B0B0] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#FFFFFF]"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to Home</span>
              </Link>

              <span className="caption-3 rounded-lg border border-[#313131] bg-[#181818] px-3 py-1 text-[#8B9BCB]">
                {siteConfig.project.deliveryTime}
              </span>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl space-y-3">
                <p className="caption-3 text-[#8B9BCB]">
                  {siteConfig.project.eyebrow}
                </p>
                <h1 className="heading-1 text-[#F2F2F0]">
                  {siteConfig.project.displayName}
                </h1>
                <p className="body-3 text-[#B0B0B0]">
                  {siteConfig.project.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  href={siteConfig.project.url}
                  external
                  variant="secondary"
                  size="md"
                  icon={<ArrowUpRight size={16} />}
                >
                  Visit {siteConfig.project.domain}
                </Button>
                <Button
                  href="/#start-project"
                  variant="primary"
                  size="md"
                  icon={<ArrowRight size={16} weight="bold" />}
                >
                  Start Your Project
                </Button>
              </div>
            </div>
          </div>
        </LuxuryReveal>

        <HairlineRule />

        <LuxuryReveal immediate delay={0.1}>
          <section
            aria-labelledby="project-scope"
            className="grid grid-cols-1 gap-6 lg:grid-cols-12"
          >
            <div className="space-y-3 rounded-2xl border border-[#313131] bg-[#181818] p-6 lg:col-span-5">
              <h2 id="project-scope" className="heading-5 text-[#F2F2F0]">
                What was built and delivered
              </h2>
              <p className="body-6 text-[#B0B0B0]">
                Built by {siteConfig.company} ({siteConfig.founderName}),{" "}
                {siteConfig.project.displayName} went from project kickoff to
                live domain launch in 3 days with a structured catalog and
                storefront layout.
              </p>
            </div>

            <div className="rounded-2xl border border-[#313131] bg-[#181818] p-6 lg:col-span-7">
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {siteConfig.project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex shrink-0 rounded-sm bg-[#272727] p-1 text-[#8B9BCB]">
                      <Check size={12} weight="bold" aria-hidden="true" />
                    </span>
                    <span className="body-6 text-[#F2F2F0]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </LuxuryReveal>

        <div className="space-y-8">
          <LuxuryReveal immediate delay={0.15}>
            <WorkExhibitionPlate
              src={heroShot.src}
              alt={heroShot.alt}
              width={heroShot.width}
              height={heroShot.height}
              caption="01 · Storefront Experience"
              priority
            />
          </LuxuryReveal>

          <LuxuryReveal>
            <WorkExhibitionPlate
              src={catalogShot.src}
              alt={catalogShot.alt}
              width={catalogShot.width}
              height={catalogShot.height}
              caption="02 · Product Catalog"
            />
          </LuxuryReveal>
        </div>

        <HairlineRule />

        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#313131] bg-[#181818] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-2">
            <h2 className="heading-5 text-[#F2F2F0]">
              Planning a storefront or business website?
            </h2>
            <p className="body-6 text-[#B0B0B0]">
              Compare Base, Super, and Pro packages or message ASpread on
              WhatsApp to discuss your requirements.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              href={buildWhatsAppUrl(
                "Hi ASpread, I saw Famous Fashion Hub and want to discuss a project."
              )}
              external
              variant="secondary"
              size="md"
              icon={<ArrowUpRight size={16} />}
            >
              WhatsApp ASpread
            </Button>
            <Button
              href="/#start-project"
              variant="primary"
              size="md"
              icon={<ArrowRight size={16} weight="bold" />}
            >
              Start Your Project
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
