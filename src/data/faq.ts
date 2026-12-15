export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: readonly FaqItem[] = [
  {
    question: "Who owns the domain name and website data?",
    answer:
      "You own your domain and business data. ASpread registers or configures the domain transparently so ownership remains with you, with no platform lock in.",
  },
  {
    question: "Are hosting renewals and recurring charges included?",
    answer:
      "First year domain registration is included across Base, Super, and Pro packages. Domain renewals from year two onward, premium hosting beyond standard free or starter tiers, paid external subscriptions, and content creation are separate and disclosed clearly in your quotation.",
  },
  {
    question: "How long does it take to build and launch a website?",
    answer:
      "Turnaround time is confirmed only after reviewing your exact project requirements during discovery so expectations stay realistic. For reference, Famous Fashion Hub was completed and delivered in 3 days once scope and assets were finalized.",
  },
  {
    question: "How do payment gateway integration and transaction fees work?",
    answer:
      "Super and Pro packages include payment gateway integration such as Razorpay. Payment gateway providers charge their own per transaction fees directly as part of merchant processing, which are separate from ASpread development charges.",
  },
  {
    question: "How does the payment schedule work before and during the build?",
    answer:
      "Development begins after an initial requirement discussion, written quotation, and scope agreement. Standard projects follow a 50% advance before work begins and 50% prior to final handover or production launch. Larger custom builds can follow agreed milestones.",
  },
  {
    question: "How many revisions are included and what happens if scope changes?",
    answer:
      "Base includes 2 revision rounds, Super includes 4 revision rounds, and Pro includes 6 revision rounds within the agreed scope. New features or changes outside the written scope are quoted separately before work starts.",
  },
  {
    question: "What does bug support after launch cover?",
    answer:
      "Included support windows (7 days on Base, 15 days on Super, and 30 days on Pro) cover resolving technical bugs or layout defects from the delivered build at no additional cost. Major feature additions are handled as separate work.",
  },
  {
    question: "Can I request a custom quotation instead of a fixed package?",
    answer:
      "Yes. If your business needs specific workflows, custom integrations, or a mix of features outside Base and Super, select Custom Quotation in the inquiry form or message ASpread on WhatsApp for a tailored estimate.",
  },
] as const;
