import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/data/page-metadata";
import { services } from "@/data/services";

// Content of this page (from SheCanScan_final.pdf)
const spaces = {
  "title": "Your Wellness, Your Way!",
  "sub": "Interactive Guide to Our Screening Spaces",
  "text": "Taking charge of your health shouldn’t feel overwhelming. Explore our specialized care spaces below, each designed to be gentle, radiation-free, and 100% attention-led."
};


const page = {
  slug: "screenings",
  kicker: spaces.sub,
  title: spaces.title,
  intro: spaces.text,
  hero: "topics" as const,
  tone: "rose" as const,
  noReviewNote: true,
  links: services.map((service) => ({ title: service.title, href: service.href, text: service.text })),
};

export const metadata: Metadata = pageMetadata(page);
export default function Page() {
  return <ContentPage page={page} />;
}
