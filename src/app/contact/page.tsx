import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { HairlineRule, LuxuryReveal } from "@/components/motion/luxury-motion";
import { RazorpayCheckout } from "@/components/payment/razorpay-checkout";

const contactDescription = `Contact ${siteConfig.company} (${siteConfig.founderName}) at ${siteConfig.email} or ${siteConfig.supportEmail} to start a website or commerce build.`;

export const metadata: Metadata = {
  title: "Contact",
  description: contactDescription,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.company,
    url: "/contact",
    title: `Contact — ${siteConfig.company}`,
    description: contactDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `Contact — ${siteConfig.company}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact — ${siteConfig.company}`,
    description: contactDescription,
    images: [
      {
        url: "/twitter-image",
        width: 1200,
        height: 630,
        alt: `Contact — ${siteConfig.company}`,
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <section className="mx-auto flex min-h-[calc(100svh-12rem)] max-w-6xl flex-col justify-center px-5 py-20 sm:px-8 lg:px-10">
      <LuxuryReveal immediate>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B9BCB]">
          Contact · {siteConfig.company}
        </p>

        <h1 className="mt-5 max-w-4xl text-[clamp(2.5rem,7vw,5.25rem)] font-medium leading-[0.98] tracking-[-0.042em] text-[#F2F2F0]">
          Have something in mind?
        </h1>
      </LuxuryReveal>

      <div className="my-12">
        <HairlineRule immediate delay={0.12} />
      </div>

      <LuxuryReveal immediate delay={0.16}>
        <div className="flex flex-col items-start justify-between gap-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9095A1]">
              General
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="luxury-link mt-2 text-[clamp(1.4rem,3.6vw,2.6rem)] font-normal tracking-[-0.025em] text-[#F2F2F0]"
            >
              {siteConfig.email}
            </a>
          </div>

          <div className="sm:text-right">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9095A1]">
              Support
            </p>
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="luxury-link mt-2 text-[clamp(1.15rem,2.4vw,1.65rem)] font-normal tracking-[-0.02em] text-[#8B9BCB]"
            >
              {siteConfig.supportEmail}
            </a>
          </div>
        </div>
      </LuxuryReveal>

      <LuxuryReveal immediate delay={0.22}>
        <div id="packages" className="mt-14 scroll-mt-24">
          <RazorpayCheckout headingLevel="h2" />
        </div>
      </LuxuryReveal>
    </section>
  );
}
