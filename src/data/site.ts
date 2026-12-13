export const siteConfig = {
  name: "Bhanuteja",
  displayName: "BHANUTEJA",
  company: "ASpread",
  companyUrl: "https://aspread.pro",
  companyDomain: "aspread.pro",
  email: "hello@aspread.pro",
  supportEmail: "support@aspread.in",
  signature: "Bhanuteja × ASpread",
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
