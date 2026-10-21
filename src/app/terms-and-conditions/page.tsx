import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/data/page-metadata";
const page = {
  slug: "terms-and-conditions",
  kicker: "TERMS",
  title: "Terms and conditions",
  intro: "Using this website means you understand the following.",
  hero: "legal" as const,
  tone: "indigo" as const,
  body: [
    "Website information is provided for general awareness and may change. It is not medical advice and does not create a clinician-patient relationship.",
    "The center is under construction. Website content, packages, prices, memberships and availability are provisional unless explicitly confirmed by SheCanScan.",
    "Do not rely on this website for urgent medical needs. Contact a qualified healthcare professional.",
  ],
};
export const metadata: Metadata = pageMetadata(page);
export default function Page() {
  return <ContentPage page={page} />;
}
