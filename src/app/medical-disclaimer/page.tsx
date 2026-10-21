import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/data/page-metadata";
import { siteConfig } from "@/data/site";
const page = {
  slug: "medical-disclaimer",
  kicker: "MEDICAL DISCLAIMER",
  title: "Information is not a diagnosis.",
  intro: siteConfig.disclaimer,
  hero: "legal" as const,
  tone: "gold" as const,
  body: [
    "Screening does not guarantee cancer detection and cannot rule out every disease. A result should be interpreted with a qualified healthcare professional.",
    "Do not delay professional assessment because of screening information or results. Thermal imaging is not a replacement for established breast screening or diagnostic methods.",
    "Medical information on this site is pending review by the Medical Director.",
  ],
};
export const metadata: Metadata = pageMetadata(page);
export default function Page() {
  return <ContentPage page={page} />;
}
