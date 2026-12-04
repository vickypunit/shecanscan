import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/data/page-metadata";

// Content of this page (from SheCanScan_final.pdf)
const spaces = {
  "title": "Your Wellness, Your Way!",
  "cervical": {
    "title": "Know Your Cervix, Love Your Body (Cervical Health & Screening)",
    "first": "Your cervix works quietly behind the scenes every single day.",
    "text": "Your cervix works quietly behind the scenes every single day. Understanding what’s normal and spotting the little signals when it needs extra care is the ultimate form of self-care. No scary hospital vibes here! At SheCanScan, we combine modern, women-led screening tools with warm, compassionate care, so every checkup feels quick, private, and empowering!",
    "items": [
      {
        "label": "Pap Smear:",
        "text": "A gentle sample of cells from the cervix for laboratory examination. Your clinician can explain what to expect and when this test may be appropriate."
      },
      {
        "label": "VIA / VILI Visual Checks:",
        "text": "Visual evaluations performed by a clinician to look for changes that may need follow-up."
      },
      {
        "label": "Colposcopy:",
        "text": "A closer examination of the cervix using magnification, which may be recommended by a clinician after screening results."
      }
    ]
  },
  "breast": {
    "title": "Smart, Gentle Care for Your Girls (Breast Health & Screening)",
    "first": "Breasts are dynamic, ever-changing, and totally unique to you."
  }
};

const page = {
  slug: "cervical-health",
  kicker: spaces.title,
  title: spaces.cervical.title,
  intro: spaces.cervical.text,
  hero: "ribbon" as const,
  tone: "mint" as const,
  noReviewNote: true,
  bullets: spaces.cervical.items,
  links: [{ title: spaces.breast.title, href: "/screenings/breast-health/", text: spaces.breast.first }],
};
export const metadata: Metadata = pageMetadata(page);
export default function Page() {
  return <ContentPage page={page} />;
}
