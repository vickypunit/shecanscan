import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/data/page-metadata";
const page = {
  slug: "breast-health",
  kicker: "BREAST HEALTH",
  title: "Information to support a conversation about breast health.",
  intro: "Screening decisions depend on individual circumstances and current clinical guidance. A qualified healthcare professional can discuss suitable options and their limitations.",
  hero: "ribbon" as const,
  tone: "rose" as const,
  body: [
    "Screening tests do not guarantee that cancer will be detected and cannot rule out every disease. Any new or concerning breast change should be discussed promptly with a healthcare professional.",
    "Thermal imaging is not a replacement for established breast cancer screening or diagnostic methods. Clinical information on this page requires Medical Director review before launch.",
  ],
  links: [{ title: "Cervical health", href: "/screenings/cervical-health/", text: "Explore related health information" }],
};
export const metadata: Metadata = pageMetadata(page);
export default function Page() {
  return <ContentPage page={page} />;
}
