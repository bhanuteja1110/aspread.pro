import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/data/site";
import { HairlineRule } from "@/components/motion/luxury-motion";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: `Refund and Cancellation Policy for website and custom software services by ${siteConfig.company}.`,
  alternates: {
    canonical: "/refund-policy",
  },
};

const REFUND_SECTIONS = [
  {
    title: "1. Written Project Terms Govern Cancellations",
    body: "All cancellations and refund requests are governed strictly by the written quotation or service agreement confirmed prior to project kickoff, under Indian jurisdiction.",
  },
  {
    title: "2. Before Development Begins",
    body: "Projects start only after requirement discovery and written scope agreement. If a client requests cancellation before design or engineering work has commenced, any eligible adjustment is reviewed according to the written project terms, excluding non refundable domain registration or external service charges already incurred.",
  },
  {
    title: "3. Work in Progress and Milestone Payments",
    body: "The 50% advance (or agreed milestone payment) funds discovery, architecture, UI design, and active engineering hours already allocated and delivered. Payments corresponding to completed work, approved milestones, or registered domains are non refundable.",
  },
  {
    title: "4. Revisions and Change Requests",
    body: "ASpread provides fixed revision rounds per tier (2 in Base, 4 in Super, 6 in Pro) to refine work within the agreed scope. Revisions are structured rather than unlimited, and out of scope features are quoted separately.",
  },
  {
    title: "5. Support and Resolution Contact",
    body: "If an issue arises during delivery or your included support window, reach out directly to support@aspread.pro, hello@aspread.pro, or WhatsApp +91 6303934410 with your order or inquiry reference so we can review and resolve it promptly.",
  },
] as const;

export default function RefundPolicyPage() {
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
          <h1 className="heading-1 text-[#F2F2F0]">
            Refund & Cancellation Policy
          </h1>
          <p className="body-3 text-[#B0B0B0]">
            Transparent refund and cancellation terms aligned with written
            project scope and milestone billing.
          </p>
        </div>

        <HairlineRule />

        <div className="space-y-4">
          {REFUND_SECTIONS.map((sec) => (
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
            <p className="title-4 text-[#F2F2F0]">Need assistance?</p>
            <p className="caption-2 text-[#B0B0B0]">
              Contact {siteConfig.supportEmail} or WhatsApp{" "}
              {siteConfig.whatsappNumber}
            </p>
          </div>
          <Button href="/contact" variant="secondary" size="md">
            Contact Support
          </Button>
        </div>
      </div>
    </article>
  );
}
