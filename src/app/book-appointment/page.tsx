import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/data/page-metadata";
const page = {
  slug: "book-appointment",
  kicker: "BOOK A SLOT",
  title: "Book your slot.",
  intro: "Choose a date and an available time. Booking is free, no payment is needed.",
  hero: "steps" as const,
  tone: "gold" as const,
  body: ["Please do not include sensitive medical information. Our team may call you to confirm details."],
  form: true,
  kind: "appointment" as const,
};
export const metadata: Metadata = pageMetadata(page);
export default function Page() {
  return <ContentPage page={page} />;
}
