export interface MembershipTier {
  id: string;
  name: string;
  term: string;
  price: string;
  extra?: string;
  href: string;
}

export const memberships: MembershipTier[] = [
  { id: "silver", name: "Silver", term: "6 Months", price: "₹9,999", href: "/contact" },
  { id: "gold", name: "Gold", term: "12 Months", price: "₹24,999", href: "/contact" },
  {
    id: "platinum",
    name: "Platinum",
    term: "12 Months",
    price: "₹49,999",
    extra: "with a dedicated Personal Wellness Advisor and premium lounge privileges",
    href: "/contact",
  },
];
