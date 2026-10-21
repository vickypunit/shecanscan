import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/data/page-metadata";
const page = {
  slug: "contact",
  kicker: "CONTACT",
  title: "We’re here to answer your questions.",
  intro: "The center is under construction. Send an enquiry or get in touch directly; enquiries do not confirm an appointment.",
  hero: "contact" as const,
  tone: "violet" as const,
  form: true,
  featuredForm: true,
  contact: {
    locationLabel: "Sector 127, Noida",
    mapTitle: "Visit SheCanScan",
    address: "Tower C, 4th Floor, Bhutani Technopark, C-403, Sector 127, Noida, Uttar Pradesh 201313",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=28.5353215,77.3456606",
    embedUrl: "https://maps.google.com/maps?q=28.5353215%2C77.3456606&z=16&output=embed",
  },
};
export const metadata: Metadata = pageMetadata(page);
export default function Page() {
  return <ContentPage page={page} />;
}
