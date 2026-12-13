export const siteConfig = {
  company: "ASpread",
  founderLine: "Founded by Bhanuteja",
  companyUrl: "https://aspread.pro",
  companyDomain: "aspread.pro",
  email: "hello@aspread.pro",
  supportEmail: "support@aspread.pro",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://aspread.pro",
  nav: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "Contact", href: "/contact" },
  ],
  project: {
    index: "01",
    eyebrow: "01 — FIRST PROJECT",
    name: "FAMOUS FASHION HUB",
    displayName: "Famous Fashion Hub",
    url: "https://famousfashionhub.in",
    domain: "famousfashionhub.in",
    images: [
      {
        id: "storefront-hero",
        label: "Storefront",
        src: "/images/famous-fashion-hub/hero-desktop.png",
        alt: "Famous Fashion Hub live storefront desktop view at famousfashionhub.in",
      },
      {
        id: "storefront-catalog",
        label: "Catalog",
        src: "/images/famous-fashion-hub/catalog-desktop.png",
        alt: "Famous Fashion Hub product catalog desktop view at famousfashionhub.in/shop",
      },
    ],
  },
} as const;
