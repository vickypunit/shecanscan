import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/data/page-metadata";

// Content of this page (from SheCanScan_final.pdf)
const spaces = {
  "title": "Your Wellness, Your Way!",
  "breast": {
    "title": "Smart, Gentle Care for Your Girls (Breast Health & Screening)",
    "first": "Breasts are dynamic, ever-changing, and totally unique to you.",
    "text": "Breasts are dynamic, ever-changing, and totally unique to you. Understanding what’s happening on the inside makes it way easier to spot what’s normal and when to check in with a doctor. Breast checkups shouldn’t feel cold, painful, or intimidating. At SheCanScan, we pair radiation-free AI thermal imaging with expert, women-led clinical care, so checking in on your breast health feels easy, safe, and empowering!",
    "items": [
      {
        "label": "Thermalytix AI Thermal Imaging (No-Touch, No-Radiation):",
        "text": "Non-contact thermal sensors and AI map temperature patterns across breast tissue without compression or ionizing radiation. Thermal imaging is an adjunct to clinical assessment, not a stand-alone test to diagnose or rule out breast cancer."
      },
      {
        "label": "Clinical Breast Exam (CBE):",
        "text": "A thorough, unhurried physical check performed gently by our trained female clinicians to assess texture, symmetry, and skin health."
      },
      {
        "label": "Guided Self-Exam Education:",
        "text": "Friendly, judgment-free guidance on breast awareness and how to notice changes, so you know when to contact a qualified healthcare professional."
      }
    ]
  },
  "cervical": {
    "title": "Know Your Cervix, Love Your Body (Cervical Health & Screening)",
    "first": "Your cervix works quietly behind the scenes every single day."
  }
};

const page = {
  slug: "breast-health",
  kicker: spaces.title,
  title: spaces.breast.title,
  intro: spaces.breast.text,
  hero: "ribbon" as const,
  tone: "rose" as const,
  noReviewNote: true,
  bullets: spaces.breast.items,
  links: [{ title: spaces.cervical.title, href: "/screenings/cervical-health/", text: spaces.cervical.first }],
};
export const metadata: Metadata = pageMetadata(page);
export default function Page() {
  return <ContentPage page={page} />;
}
