export const siteConfig = {
  name: "SheCanScan",
  parentBrand: "SheWings Healthcare",
  domain: "https://shecanscan.com",
  tagline: "Preventive Healthcare Reimagined",
  heroHeadline: "Early Detection. Better Outcomes. Healthier Lives.",
  whatsappPhone: "918800633291",
  phoneDisplay: "+91 88006 33291",
  email: "info@shecanscan.com",
  announcement: "Our women-focused screening center is coming soon.",
  navigation: [
    { label: "About", href: "/about/" },
    { label: "Screenings", href: "/screenings/" },
    { label: "Packages", href: "/packages/" },
    { label: "Memberships", href: "/memberships/" },
    { label: "Our Team", href: "/our-team/" },
    { label: "Contact", href: "/contact/" },
  ],
  legalRoutes: {
    privacy: "/privacy-policy/",
    terms: "/terms-and-conditions/",
    disclaimer: "/medical-disclaimer/",
  },
  disclaimer:
    "Website information is for general awareness and does not replace professional medical advice, diagnosis, or treatment. Screening does not guarantee detection and cannot rule out every disease. Please consult a qualified healthcare professional.",
} as const;
export const whatsappHref = (
  message = "Hello, I would like to know more about SheCanScan.",
) =>
  `https://wa.me/${siteConfig.whatsappPhone}?text=${encodeURIComponent(message)}`;
