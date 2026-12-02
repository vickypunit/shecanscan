import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/data/page-metadata";
import { packages } from "@/data/packages";

// Content of this page (from shecanscan_draft.pdf)
const packagesHead = {
  "kicker": "CURATED CARE PACKAGES & MEMBERSHIPS",
  "title": "Transparent, All-Inclusive Preventive Wellness",
  "includedLabel": "What’s Included"
};

const page = {
  slug: "packages",
  kicker: packagesHead.kicker,
  title: packagesHead.title,
  intro: "",
  hero: "pricing" as const,
  tone: "gold" as const,
  noReviewNote: true,
  cards: packages.map((item) => ({ title: item.name, tier: item.tier, price: item.price, note: item.note, label: packagesHead.includedLabel })),
};
export const metadata: Metadata = pageMetadata(page);
export default function Page() {
  return <ContentPage page={page} />;
}
