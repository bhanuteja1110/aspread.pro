import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  EnvelopeSimple,
  GithubLogo,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { HairlineRule, LuxuryReveal } from "@/components/motion/luxury-motion";
import { ProjectInquiryForm } from "@/components/inquiry/project-inquiry-form";
import { RazorpayCheckout } from "@/components/payment/razorpay-checkout";

const contactDescription = `Contact ${siteConfig.company} via WhatsApp (${siteConfig.whatsappNumber}) or ${siteConfig.email} to start a website or custom digital solution project.`;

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
    title: `Contact · ${siteConfig.company}`,
    description: contactDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `Contact · ${siteConfig.company}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact · ${siteConfig.company}`,
    description: contactDescription,
    images: [
      {
        url: "/twitter-image",
        width: 1200,
        height: 630,
        alt: `Contact · ${siteConfig.company}`,
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <div className="bg-[#000000] py-12 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <LuxuryReveal immediate>
          <div className="space-y-6">
            <Link
              href="/"
              className="title-4 inline-flex items-center gap-2 text-[#B0B0B0] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#FFFFFF]"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <div className="max-w-2xl space-y-3">
              <p className="caption-3 text-[#8B9BCB]">
                Contact · {siteConfig.company}
              </p>
              <h1 className="heading-1 text-[#F2F2F0]">
                Start your project inquiry
              </h1>
              <p className="body-3 text-[#B0B0B0]">
                Discuss your requirements directly with ASpread via WhatsApp or
                the inquiry form below before paying anything.
              </p>
            </div>
          </div>
        </LuxuryReveal>

        <LuxuryReveal immediate delay={0.08}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <a
              href={buildWhatsAppUrl(
                "Hi ASpread, I would like to discuss a website project."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-[#5268B8] bg-[#1F1F1F] p-6 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#8B9BCB] hover:bg-[#272727]"
            >
              <div className="space-y-1">
                <p className="caption-3 inline-flex items-center gap-2 text-[#8B9BCB]">
                  <WhatsappLogo size={16} weight="fill" aria-hidden="true" />
                  <span>WhatsApp Business</span>
                </p>
                <p className="title-2 font-mono text-[#FFFFFF]">
                  {siteConfig.whatsappNumber}
                </p>
              </div>
              <ArrowUpRight
                size={18}
                className="text-[#8B9BCB]"
                aria-hidden="true"
              />
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center justify-between rounded-2xl border border-[#313131] bg-[#181818] p-6 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#5268B8]"
            >
              <div className="space-y-1">
                <p className="caption-3 inline-flex items-center gap-2 text-[#9B9B9B]">
                  <EnvelopeSimple size={16} aria-hidden="true" />
                  <span>Project Inquiries</span>
                </p>
                <p className="title-2 font-mono text-[#F2F2F0]">
                  {siteConfig.email}
                </p>
              </div>
              <ArrowUpRight
                size={18}
                className="text-[#9B9B9B]"
                aria-hidden="true"
              />
            </a>

            <a
              href={siteConfig.socialProfiles[0]}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-[#313131] bg-[#181818] p-6 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#5268B8]"
            >
              <div className="space-y-1">
                <p className="caption-3 inline-flex items-center gap-2 text-[#9B9B9B]">
                  <GithubLogo size={16} aria-hidden="true" />
                  <span>GitHub</span>
                </p>
                <p className="title-2 font-mono text-[#F2F2F0]">
                  bhanuteja1110
                </p>
              </div>
              <ArrowUpRight
                size={18}
                className="text-[#9B9B9B]"
                aria-hidden="true"
              />
            </a>
          </div>
        </LuxuryReveal>

        <HairlineRule />

        <section aria-label="Project inquiry form">
          <LuxuryReveal immediate delay={0.12}>
            <ProjectInquiryForm />
          </LuxuryReveal>
        </section>

        <HairlineRule />

        <section id="booking" className="scroll-mt-24">
          <LuxuryReveal>
            <RazorpayCheckout headingLevel="h2" />
          </LuxuryReveal>
        </section>
      </div>
    </div>
  );
}
