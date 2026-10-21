import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/data/page-metadata";
const page = {
  slug: "corporate-wellness",
  kicker: "CORPORATE WELLNESS",
  title: "Thoughtful wellness conversations at work.",
  intro: "Tell us about your organisation’s interests and we can begin a conversation about a women-focused wellness initiative.",
  hero: "workplace" as const,
  tone: "mint" as const,
  body: ["Programme scope, availability and clinical content will be confirmed after discussion and appropriate review."],
  form: true,
  kind: "corporate" as const,
};
export const metadata: Metadata = pageMetadata(page);
export default function Page() {
  return <ContentPage page={page} />;
}
