export type PackageId = "base" | "super" | "pro";

export interface ServicePackage {
  id: PackageId;
  index: string;
  name: string;
  tierLabel: string;
  badge?: string;
  recommended?: boolean;
  priceInr: number;
  priceLabel: string;
  priceNote: string;
  amountPaise: number;
  audience: string;
  features: readonly string[];
  ctaLabel: string;
}

export interface ComparisonRow {
  feature: string;
  base: boolean | string;
  super: boolean | string;
  pro: boolean | string;
}

export const servicePackages: readonly ServicePackage[] = [
  {
    id: "base",
    index: "01",
    name: "Base",
    tierLabel: "Starter",
    priceInr: 5000,
    priceLabel: "₹5,000",
    priceNote: "Fixed package price",
    amountPaise: 500_000,
    audience: "For individuals, portfolios and small businesses.",
    features: [
      "Up to 5 website pages",
      "Responsive mobile and desktop design",
      "Modern UI and clean animations",
      "Contact form",
      "Basic SEO setup",
      "Domain registration for the first year",
      "Website deployment",
      "2 revision rounds",
      "7 days of bug support after launch",
    ],
    ctaLabel: "Select Base",
  },
  {
    id: "super",
    index: "02",
    name: "Super",
    tierLabel: "Recommended",
    badge: "Recommended",
    recommended: true,
    priceInr: 12000,
    priceLabel: "₹12,000",
    priceNote: "Fixed package price",
    amountPaise: 1_200_000,
    audience: "For growing businesses that need more functionality.",
    features: [
      "Up to 10 website pages",
      "Everything in Base",
      "Payment gateway integration",
      "Product or service listing",
      "Easy admin content management",
      "Advanced contact and inquiry forms",
      "Google Analytics integration",
      "Advanced page SEO",
      "Domain registration for the first year",
      "4 revision rounds",
      "15 days of bug support after launch",
    ],
    ctaLabel: "Select Super",
  },
  {
    id: "pro",
    index: "03",
    name: "Pro",
    tierLabel: "Advanced",
    priceInr: 20000,
    priceLabel: "Starting ₹20,000",
    priceNote: "Scoped to requirements",
    amountPaise: 2_000_000,
    audience: "For established businesses, ecommerce and custom requirements.",
    features: [
      "Custom website architecture and design",
      "Everything in Super",
      "Online store and ecommerce functionality",
      "Product and inventory management",
      "Customer accounts and order management",
      "Advanced admin dashboard",
      "Database and API integration",
      "Custom business workflows",
      "Advanced SEO and performance tuning",
      "6 revision rounds",
      "30 days of bug support after launch",
      "Priority technical support",
    ],
    ctaLabel: "Request Pro Quote",
  },
] as const;

export const packageCommercialNote =
  "Domain renewal, hosting beyond included allowances, paid external services, payment gateway transaction fees, content creation, and additional features are billed separately unless explicitly included in your written quotation. Pro pricing depends on project scope.";

export const packageComparisonRows: readonly ComparisonRow[] = [
  { feature: "Responsive design", base: true, super: true, pro: true },
  { feature: "Custom UI design", base: true, super: true, pro: true },
  { feature: "Website pages", base: "5", super: "10", pro: "Custom" },
  { feature: "Domain first year", base: true, super: true, pro: true },
  { feature: "Deployment", base: true, super: true, pro: true },
  { feature: "Contact form", base: true, super: true, pro: true },
  { feature: "Basic SEO", base: true, super: true, pro: true },
  { feature: "Advanced SEO", base: false, super: true, pro: true },
  { feature: "Payment integration", base: false, super: true, pro: true },
  { feature: "Product listings", base: false, super: true, pro: true },
  { feature: "Content management", base: false, super: true, pro: true },
  { feature: "Ecommerce", base: false, super: false, pro: true },
  { feature: "Customer accounts", base: false, super: false, pro: true },
  { feature: "Inventory management", base: false, super: false, pro: true },
  { feature: "Custom dashboard", base: false, super: false, pro: true },
  { feature: "API integration", base: false, super: false, pro: true },
  { feature: "Analytics", base: false, super: true, pro: true },
  { feature: "Revision rounds", base: "2", super: "4", pro: "6" },
  { feature: "Bug support", base: "7 days", super: "15 days", pro: "30 days" },
] as const;

export function findServicePackage(id: string): ServicePackage | undefined {
  return servicePackages.find((pkg) => pkg.id === id);
}
