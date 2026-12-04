import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer, MobileActions } from "@/components/site-shell";
import QuoteModal from "@/components/QuoteModal";
import { ScrollProgress } from "@/components/scroll-progress";
import { Chatbot } from "@/components/chatbot";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  name: "SheCanScan",
  url: "https://shecanscan.com",
  email: "info@shecanscan.com",
  telephone: "+918800633291",
  slogan: "Preventive Healthcare Reimagined",
  parentOrganization: { "@type": "Organization", name: "SheWings Healthcare" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Tower C, 4th Floor, Bhutani Technopark, C-403, Sector 127",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "201313",
    addressCountry: "IN",
  },
};

const themeInit = `try{var t=localStorage.getItem("scs-theme");if(!t){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}`;
export const metadata: Metadata = {
  metadataBase: new URL("https://shecanscan.com"),
  title: {
    default: "SheCanScan | Preventive Healthcare Reimagined",
    template: "%s | SheCanScan",
  },
  description:
    "Women-focused preventive screening by SheWings Healthcare, with attentive care, clear information, and a more reassuring experience.",
  openGraph: {
    title: "SheCanScan | Preventive Healthcare Reimagined",
    description:
      "Because “everything looks normal” isn’t an answer. Explore women-focused preventive screening and attentive care.",
    url: "https://shecanscan.com",
    siteName: "SheCanScan",
    type: "website",
  },
  robots: { index: true, follow: true },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ScrollProgress />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <MobileActions />
        <QuoteModal />
        <Chatbot />
      </body>
    </html>
  );
}
