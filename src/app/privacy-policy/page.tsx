import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { pageMetadata } from "@/data/page-metadata";
import { siteConfig } from "@/data/site";
const page = {
  slug: "privacy-policy",
  kicker: "PRIVACY",
  title: "Privacy policy",
  intro: "Your privacy matters to us.",
  hero: "legal" as const,
  tone: "mint" as const,
  body: [
    "General enquiry forms do not store anything: your browser opens WhatsApp with a draft message, and you choose whether to send it. When you book a slot, we store your name, mobile number, optional email, chosen screening, date and time so that we can manage your appointment and contact you about it. These details are saved in a private Google Sheet, are sent to our team by email, and are used only for this purpose.",
    `Please do not submit sensitive health information through website forms. You may contact us at ${siteConfig.email} with privacy questions.`,
    "This policy may be updated as the center and its digital services develop.",
  ],
};
export const metadata: Metadata = pageMetadata(page);
export default function Page() {
  return <ContentPage page={page} />;
}
