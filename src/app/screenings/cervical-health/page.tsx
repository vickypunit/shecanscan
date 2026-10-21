import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/data/page-metadata";
const page = {
  slug: "cervical-health",
  kicker: "CERVICAL HEALTH",
  title: "Clear, supportive information about cervical health.",
  intro: "Cervical screening and follow-up depend on personal health history and local clinical guidance. Discuss questions with a qualified healthcare professional.",
  hero: "reminders" as const,
  tone: "mint" as const,
  body: [
    "A screening result is not a diagnosis. A healthcare professional can explain what results mean and whether follow-up is needed.",
    "This general information is not a substitute for medical advice. Clinical content is pending Medical Director review.",
  ],
  links: [{ title: "Breast health", href: "/screenings/breast-health/", text: "Explore related health information" }],
};
export const metadata: Metadata = pageMetadata(page);
export default function Page() {
  return <ContentPage page={page} />;
}
