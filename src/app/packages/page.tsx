import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/data/page-metadata";
import { packages } from "@/data/packages";
const page = {
  slug: "packages",
  kicker: "SCREENING PACKAGES",
  title: "Planned options, with details coming soon.",
  intro: "Package names and prices below were supplied for planning. Inclusions, eligibility and prices are unverified and require approval before public launch.",
  hero: "pricing" as const,
  tone: "gold" as const,
  cards: packages.map((item) => ({ title: item.name, price: item.price, note: item.note })),
};
export const metadata: Metadata = pageMetadata(page);
export default function Page() {
  return <ContentPage page={page} />;
}
