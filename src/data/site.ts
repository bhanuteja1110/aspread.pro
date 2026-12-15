export const siteConfig = {
  company: "ASpread",
  founderName: "Sanjeevanraopet Bhanuteja",
  founderShortName: "Bhanuteja",
  founderLine: "Founded by Sanjeevanraopet Bhanuteja",
  tagline: "Digital Experiences, Websites & Custom Solutions",
  description:
    "ASpread builds digital experiences, websites and custom solutions for businesses. Clear packages from ₹5,000, transparent scope, and direct support.",
  companyUrl: "https://aspread.pro",
  companyDomain: "aspread.pro",
  email: "hello@aspread.pro",
  supportEmail: "support@aspread.pro",
  whatsappNumber: "+91 6303934410",
  whatsappDigits: "916303934410",
  whatsappUrl: "https://wa.me/916303934410",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://aspread.pro",
  socialProfiles: ["https://github.com/bhanuteja1110"] as const,
  nav: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "Packages", href: "/#packages" },
    { label: "Contact", href: "/contact" },
  ],
  legalNav: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/refund-policy" },
    { label: "Contact", href: "/contact" },
  ],
  project: {
    index: "01",
    eyebrow: "01 · Completed Client Project",
    name: "Famous Fashion Hub",
    displayName: "Famous Fashion Hub",
    deliveryTime: "Delivered in 3 days",
    url: "https://famousfashionhub.in/",
    domain: "famousfashionhub.in",
    summary:
      "Custom online fashion storefront and structured product catalog built and launched on a custom domain in 3 days.",
    highlights: [
      "Custom storefront interface built for mobile and desktop shoppers",
      "Structured product catalog and category browsing at famousfashionhub.in",
      "Custom domain configuration, SSL setup, and production deployment",
      "Completed and delivered end to end in 3 days",
    ],
    images: [
      {
        id: "storefront-hero",
        label: "Storefront",
        src: "/images/famous-fashion-hub/hero-desktop.webp",
        width: 1422,
        height: 748,
        alt: "Famous Fashion Hub live storefront desktop view at famousfashionhub.in",
      },
      {
        id: "storefront-catalog",
        label: "Catalog",
        src: "/images/famous-fashion-hub/catalog-desktop.webp",
        width: 1422,
        height: 748,
        alt: "Famous Fashion Hub product catalog desktop view at famousfashionhub.in/shop",
      },
    ],
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
