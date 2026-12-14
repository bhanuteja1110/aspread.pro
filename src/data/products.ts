export interface ServicePackage {
  id:
    | "single-website-domain"
    | "websites-payment-domain"
    | "buy-me-a-coffee";
  index: string;
  name: string;
  shortLabel: string;
  description: string;
  priceInr: number;
  priceLabel: string;
  amountPaise: number;
}

export const servicePackages: readonly ServicePackage[] = [
  {
    id: "single-website-domain",
    index: "01",
    name: "Single Website with Domain",
    shortLabel: "6K",
    description:
      "Single custom website design and deployment including domain setup.",
    priceInr: 6000,
    priceLabel: "₹6,000",
    amountPaise: 600_000,
  },
  {
    id: "websites-payment-domain",
    index: "02",
    name: "Websites with Payment Integration & Domain",
    shortLabel: "15K",
    description:
      "Websites with Razorpay payment integration and domain setup.",
    priceInr: 15000,
    priceLabel: "₹15,000",
    amountPaise: 1_500_000,
  },
  {
    id: "buy-me-a-coffee",
    index: "03",
    name: "Buy Me a Coffee",
    shortLabel: "₹10",
    description:
      "Support ASpread with a quick ₹10 coffee contribution.",
    priceInr: 10,
    priceLabel: "₹10",
    amountPaise: 1_000,
  },
] as const;

export function findServicePackage(
  id: string
): ServicePackage | undefined {
  return servicePackages.find((pkg) => pkg.id === id);
}
