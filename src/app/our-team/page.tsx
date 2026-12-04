import type { Metadata } from "next";
import { Award, Globe2 } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { TeamShowcase } from "@/components/team-showcase";
import { pageMetadata } from "@/data/page-metadata";
import "@/components/pdf-content.css";

// Content of this page (from SheCanScan_final.pdf)
const authority = {
  kicker: "BACKED BY AUTHORITY & GRASSROOTS TRUST",
  title: "The SheWings Legacy & Clinical Leadership",
  intro:
    "Luxury means nothing without clinical rigor. SheCanScan is backed by the decade-long social impact of SheWings Healthcare and led by nationally recognized medical and public-health pioneers:",
  items: [
    {
      label: "The SheWings Legacy (Est. 2019):",
      text: "Known for launching India’s first minor-friendly sanitary pads, SheWings has impacted over 1.06 Crore women across Delhi NCR through 5,000+ grassroots health and awareness camps across 1,000+ communities.",
    },
    {
      label: "Madan Mohit Bhardwaj - Founder & Chairman:",
      text: "Brings 18+ years of leadership in public policy, healthcare management, and women’s health advocacy; serves as a Member of the Technical Advisory Group (TAG) on Menstrual Hygiene Management under the Ministry of Health & Family Welfare, Government of India.",
    },
    {
      label: "Dr. Rajesh Mishra -Medical Director (MBBS, MD, DM):",
      text: "Distinguished alumnus of AIIMS New Delhi and former Director of Critical Care at Moolchand Hospital, ensuring every protocol meets gold-standard clinical accuracy.",
    },
    {
      label: "Global & Institutional Trust:",
      text: "Validated by pre-launch orders worth $1 Million, partnerships with leading hospitals (Yashoda Hospitals, The Medicity), universities (Amity, Sharda, Prometheus), and proud visits from global dignitaries including Mrs. Véronique Herminie, First Lady of the Republic of Seychelles.",
    },
  ],
};

const page = {
  slug: "our-team",
  kicker: authority.kicker,
  title: authority.title,
  intro: authority.intro,
  hero: "team" as const,
  tone: "indigo" as const,
  hideVisual: true,
};

export const metadata: Metadata = pageMetadata(page);

const icons = [Award, Award, Award, Globe2];

export default function Page() {
  return (
    <main id="main">
      <PageHero page={page} />
      <section className="page-content ot">
        <Reveal className="team-anchor">
          <div id="team" />
          <TeamShowcase />
        </Reveal>
        <div className="ot-duo">
          {authority.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={item.label} delay={i * 0.1}>
                <article className="ot-card">
                  <span className="ot-icon"><Icon size={26} strokeWidth={1.6} /></span>
                  <h2>{item.label}</h2>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </main>
  );
}
