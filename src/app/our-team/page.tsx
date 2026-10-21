import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/data/page-metadata";
const page = {
  slug: "our-team",
  kicker: "OUR TEAM",
  title: "The people building SheCanScan.",
  intro: "We will share approved profiles and professional details here when they are ready.",
  hero: "team" as const,
  tone: "indigo" as const,
  teamShowcase: true,
  body: ["Names listed below were supplied for configuration. Qualifications, roles, biographies and affiliations have not been verified and are intentionally not stated."],
};
export const metadata: Metadata = pageMetadata(page);
export default function Page() {
  return <ContentPage page={page} />;
}
