import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/data/site";
import { HairlineRule } from "@/components/motion/luxury-motion";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.company} (${siteConfig.companyDomain}) covering project inquiries, analytics, and payment processing.`,
  alternates: {
    canonical: "/privacy",
  },
};

const SECTIONS = [
  {
    title: "1. Scope and Brand Identity",
    body: "This Privacy Policy applies to visitors and clients using aspread.pro, operated under the public brand ASpread. Where formal contracting details are required, the applicable legal contracting entity is specified in your written project quotation or agreement under Indian law.",
  },
  {
    title: "2. Information You Provide",
    body: "When you complete the project inquiry form, message ASpread on WhatsApp (+91 6303934410), or email hello@aspread.pro, we collect the contact details and project requirements you voluntarily share, such as your name, business name, email address, phone or WhatsApp number, and project scope notes.",
  },
  {
    title: "3. Payment Processing via Razorpay",
    body: "Project advance or package payments made through the booking section are processed by Razorpay. ASpread receives payment verification references (such as order ID and payment ID) and does not store your card numbers, UPI credentials, or banking passwords on our servers.",
  },
  {
    title: "4. Analytics and Cookies",
    body: "When configured, Google Analytics helps ASpread understand traffic sources and page usage with IP anonymization enabled and respect for browser Do Not Track and Global Privacy Control signals. You can disable cookies in your browser settings at any time.",
  },
  {
    title: "5. How Information Is Used",
    body: "We use your information strictly to evaluate project requirements, prepare written quotations, deliver agreed website or digital solution builds, provide included bug support, and handle billing or legal compliance under applicable Indian regulations.",
  },
  {
    title: "6. Data Retention and Contact",
    body: "Project inquiry details and client records are retained only as long as necessary for active communication, service delivery, or statutory accounting requirements. To request access, correction, or deletion of your inquiry details, contact hello@aspread.pro or support@aspread.pro.",
  },
] as const;

export default function PrivacyPolicyPage() {
  return (
    <article className="bg-[#000000] py-12 sm:py-20">
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <Link
            href="/"
            className="title-4 inline-flex items-center gap-2 text-[#B0B0B0] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#FFFFFF]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <p className="caption-3 text-[#8B9BCB]">Legal · {siteConfig.company}</p>
          <h1 className="heading-1 text-[#F2F2F0]">Privacy Policy</h1>
          <p className="body-3 text-[#B0B0B0]">
            Effective framework for aspread.pro under Indian data protection
            principles, subject to confirmed contracting entity details in your
            written agreement.
          </p>
        </div>

        <HairlineRule />

        <div className="space-y-4">
          {SECTIONS.map((sec) => (
            <section
              key={sec.title}
              className="space-y-2 rounded-2xl border border-[#313131] bg-[#181818] p-6"
            >
              <h2 className="heading-6 text-[#F2F2F0]">{sec.title}</h2>
              <p className="body-6 text-[#B0B0B0]">{sec.body}</p>
            </section>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#313131] bg-[#181818] p-6">
          <div className="space-y-1">
            <p className="title-4 text-[#F2F2F0]">Questions about privacy?</p>
            <p className="caption-2 text-[#B0B0B0]">
              Email {siteConfig.email} or {siteConfig.supportEmail}
            </p>
          </div>
          <Button href="/contact" variant="secondary" size="md">
            Contact Information
          </Button>
        </div>
      </div>
    </article>
  );
}
