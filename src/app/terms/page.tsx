import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/data/site";
import { HairlineRule } from "@/components/motion/luxury-motion";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions governing website design, development, domain setup, and payment terms with ${siteConfig.company}.`,
  alternates: {
    canonical: "/terms",
  },
};

const TERMS = [
  {
    title: "1. Contracting Brand and Jurisdiction",
    body: "These Terms and Conditions govern engagements initiated through aspread.pro under the brand name ASpread. All agreements are proposed under Indian jurisdiction, with final contracting entity details confirmed in the written quotation or service agreement prior to kickoff.",
  },
  {
    title: "2. Scope, Packages, and Custom Quotations",
    body: "Base (₹5,000), Super (₹12,000), and Pro (Starting ₹20,000) outline standard package tiers. Final deliverables, page count, custom workflows, and turnaround timelines are confirmed only after requirement discovery and written quotation approval.",
  },
  {
    title: "3. Payment Structure",
    body: "Standard projects follow a 50% advance payment before development begins and the remaining 50% prior to final handover or production launch. Larger projects may use an agreed milestone schedule specified in writing.",
  },
  {
    title: "4. Domain Ownership and Exclusions",
    body: "Clients retain ownership of their domain registration and business data. First year domain registration is included as stated in the package, while domain renewals, premium hosting beyond included allowances, external paid subscriptions, payment gateway transaction fees, content creation, and additional out of scope features are charged separately unless explicitly stated in the quotation.",
  },
  {
    title: "5. Revisions and Scope Changes",
    body: "Base includes 2 revision rounds, Super includes 4 revision rounds, and Pro includes 6 revision rounds within the agreed scope. Requests outside the approved project scope are evaluated and quoted separately before work proceeds.",
  },
  {
    title: "6. Included Bug Support",
    body: "Included support after launch (7 days for Base, 15 days for Super, 30 days for Pro) covers fixing defects in delivered code or layouts. New pages, redesigns, external service outages, or post delivery feature additions are outside free bug support.",
  },
] as const;

export default function TermsPage() {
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
          <h1 className="heading-1 text-[#F2F2F0]">Terms & Conditions</h1>
          <p className="body-3 text-[#B0B0B0]">
            Clear commercial terms covering scope approval, payment milestones,
            domain ownership, revisions, and support under Indian jurisdiction.
          </p>
        </div>

        <HairlineRule />

        <div className="space-y-4">
          {TERMS.map((item) => (
            <section
              key={item.title}
              className="space-y-2 rounded-2xl border border-[#313131] bg-[#181818] p-6"
            >
              <h2 className="heading-6 text-[#F2F2F0]">{item.title}</h2>
              <p className="body-6 text-[#B0B0B0]">{item.body}</p>
            </section>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#313131] bg-[#181818] p-6">
          <div className="space-y-1">
            <p className="title-4 text-[#F2F2F0]">
              Review our cancellation policy
            </p>
            <p className="caption-2 text-[#B0B0B0]">
              See how refunds and cancellations are handled under written project
              terms.
            </p>
          </div>
          <Button href="/refund-policy" variant="secondary" size="md">
            Refund Policy
          </Button>
        </div>
      </div>
    </article>
  );
}
