import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/data/page-metadata";
const page = {
  slug: "clients",
  kicker: "COLLABORATIONS",
  title: "Building relationships with care.",
  intro: "We look forward to sharing confirmed collaborations here when we have permission to do so.",
  hero: "network" as const,
  tone: "indigo" as const,
  body: ["No client names or logos are published at this time."],
  links: [{ title: "Explore corporate wellness", href: "/corporate-wellness/", text: "Start a conversation with us" }],
};
export const metadata: Metadata = pageMetadata(page);
export default function Page() {
  return <ContentPage page={page} />;
}
