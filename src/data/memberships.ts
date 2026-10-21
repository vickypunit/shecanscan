export interface MembershipTier {
  id: string;
  tag: string;
  name: string;
  term: string;
  price: string;
  description: string;
  features: string[];
  highlight?: boolean;
  href: string;
}

export const membershipNote =
  "Prices are supplied for planning and require business approval. Benefits, eligibility, and terms have not yet been confirmed.";

export const memberships: MembershipTier[] = [
  {
    id: "silver",
    tag: "#1 / PLANNED OPTION",
    name: "Silver",
    term: "6 months",
    price: "₹9,999",
    description: "Essential preventive screening aur routine baseline diagnostics ke liye planned package.",
    features: [
      "Annual preventative health check-up",
      "Baseline blood profile & vitals screening",
      "1x Doctor follow-up consultation",
      "Dedicated digital health record access",
      "Standard priority appointment scheduling"
    ],
    highlight: false,
    href: "/contact",
  },
  {
    id: "gold",
    tag: "#2 / PLANNED OPTION",
    name: "Gold",
    term: "12 months",
    price: "₹24,999",
    description: "Year-round comprehensive women-focused screening aur continuous health tracking ke liye.",
    features: [
      "Comprehensive annual women's wellness screening",
      "Breast & cervical preventive health consultations",
      "Bi-annual complete metabolic & lifestyle panels",
      "4x Specialist review & guidance sessions",
      "Priority WhatsApp & phone care coordinator",
      "10% discount on supplementary diagnostic tests"
    ],
    highlight: true,
    href: "/contact",
  },
  {
    id: "platinum",
    tag: "#3 / PLANNED OPTION",
    name: "Platinum",
    term: "12 months",
    price: "₹49,999",
    description: "Premium all-inclusive preventive care suite with dedicated medical team access.",
    features: [
      "Complete advanced whole-body preventive diagnostics",
      "Full breast imaging & advanced cervical screening",
      "Quarterly personalized doctor consultations",
      "Dedicated personal healthcare manager",
      "Unlimited digital query resolution & triage",
      "Family member wellness add-on privileges"
    ],
    highlight: false,
    href: "/contact",
  },
];