import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/data/page-metadata";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

const page = {
  slug: "screenings",
  kicker: "SCREENING INFORMATION",
  title: "Understand your options. Make informed choices.",
  intro: "Explore general information about breast and cervical health and speak with qualified healthcare professionals about what may be appropriate for you.",
  hero: "topics" as const,
  tone: "rose" as const,
  body: [siteConfig.disclaimer, "This website does not provide diagnosis or individualized medical advice. Do not delay professional assessment of symptoms while waiting for screening."],
  links: services.map((service) => ({ title: service.title, href: service.href, text: service.text })),
};

export const metadata: Metadata = pageMetadata(page);
export default function Page() {
  return <ContentPage page={page} />;
}
