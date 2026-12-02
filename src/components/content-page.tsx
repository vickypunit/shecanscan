import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";
import { BookingForm } from "@/components/booking-form";
import { Reveal } from "@/components/reveal";
import { GlowCard, GlowLink } from "@/components/fx";
import { TeamShowcase } from "@/components/team-showcase";
import "./pdf-content.css";
import { PageHero, type HeroKind, type Tone } from "@/components/page-hero";

export type ContentPageData = {
  slug: string;
  kicker: string;
  title: string;
  intro: string;
  hero: HeroKind;
  tone: Tone;
  body?: string[];
  bullets?: { label: string; text: string }[];
  noReviewNote?: boolean;
  form?: boolean;
  featuredForm?: boolean;
  teamShowcase?: boolean;
  contact?: {
    locationLabel: string;
    mapTitle: string;
    address: string;
    directionsUrl: string;
    embedUrl: string;
  };
  kind?: "general" | "corporate" | "appointment";
  links?: { title: string; href: string; text: string }[];
  cards?: { title: string; tier?: string; price: string; note: string; label?: string }[];
};


const relatedMap: Record<string, string[]> = {
  about: ["screenings", "our-team"],
  screenings: ["packages", "our-team"],
  "breast-health": ["cervical-health", "packages"],
  "cervical-health": ["breast-health", "packages"],
  packages: ["memberships", "contact"],
  memberships: ["packages", "contact"],
  "our-team": ["about", "contact"],
  "corporate-wellness": ["clients", "contact"],
  clients: ["corporate-wellness", "contact"],
  contact: ["about", "corporate-wellness"],
  "book-appointment": ["screenings", "packages"],
  "privacy-policy": ["terms-and-conditions", "medical-disclaimer"],
  "terms-and-conditions": ["privacy-policy", "medical-disclaimer"],
  "medical-disclaimer": ["privacy-policy", "terms-and-conditions"],
};

const relatedInfo: Record<string, { title: string; href: string; text: string }> = {
  about: { title: "About SheCanScan", href: "/about/", text: "Our approach to preventive health." },
  screenings: { title: "Screening information", href: "/screenings/", text: "Breast and cervical health topics." },
  "breast-health": { title: "Breast health", href: "/screenings/breast-health/", text: "General information and limitations." },
  "cervical-health": { title: "Cervical health", href: "/screenings/cervical-health/", text: "Clear, supportive information." },
  packages: { title: "Packages", href: "/packages/", text: "Planned options and indicative prices." },
  memberships: { title: "Memberships", href: "/memberships/", text: "A longer-term approach to prevention." },
  "our-team": { title: "Our team", href: "/our-team/", text: "The people building SheCanScan." },
  "corporate-wellness": { title: "Corporate wellness", href: "/corporate-wellness/", text: "Wellness conversations at work." },
  clients: { title: "Collaborations", href: "/clients/", text: "Relationships built with care." },
  contact: { title: "Contact us", href: "/contact/", text: "Call, WhatsApp, email or visit." },
  "book-appointment": { title: "Book your slot", href: "/book-appointment/", text: "Pick a date and time." },
  "privacy-policy": { title: "Privacy policy", href: "/privacy-policy/", text: "How your information is handled." },
  "terms-and-conditions": { title: "Terms and conditions", href: "/terms-and-conditions/", text: "Using this website." },
  "medical-disclaimer": { title: "Medical disclaimer", href: "/medical-disclaimer/", text: "Information is not a diagnosis." },
};

export function ContentPage({ page }: { page: ContentPageData }) {
  return (
    <main id="main">
      <PageHero page={page} />
      <section className="page-content">
        {page.contact ? null : page.body?.length && page.hero === "legal" ? (
          <div className="legal-list">
            {page.body.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className="legal-item">
                  <span className="legal-num">{String(i + 1).padStart(2, "0")}</span>
                  <p>{paragraph}</p>
                </div>
              </Reveal>
            ))}
          </div>
        ) : page.body?.length ? (
          <Reveal className="prose">
            {page.body.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          </Reveal>
        ) : null}
        {page.bullets && (
          <Reveal>
            <ul className="pdf-bullets">
              {page.bullets.map((b) => (
                <li key={b.label}><strong>{b.label}</strong> {b.text}</li>
              ))}
            </ul>
          </Reveal>
        )}
        {page.teamShowcase && <Reveal className="team-anchor"><div id="team" /><TeamShowcase /></Reveal>}
        {page.cards && (
          <div className="price-grid">
            {page.cards.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.08}>
                <GlowCard className="price-card">
                  <span className="card-kicker">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{card.title}</h3>
                  {card.tier && <p>{card.tier}</p>}
                  <p className={card.price.includes("₹") ? "price" : "price price-text"}>{card.price}</p>
                  {card.label && <span className="card-kicker">{card.label}</span>}
                  <p>{card.note}</p>
                  <Link href="/contact/" className="card-link">
                    Ask for details <ArrowUpRight size={16} />
                  </Link>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        )}
        {page.links && (
          <div className="content-cards">
            {page.links.map((link, i) => (
              <Reveal key={link.title} delay={i * 0.08}>
                <GlowLink className="content-card" href={link.href}>
                  <h2>{link.title}</h2>
                  <p>{link.text}</p>
                  <span className="text-link">Learn more <ArrowUpRight size={16} /></span>
                </GlowLink>
              </Reveal>
            ))}
          </div>
        )}
        {page.form && page.kind === "appointment" && (
          <>
            <span id="enquiry" className="anchor-offset" />
            <Reveal className="bk-reveal">
              <BookingForm />
            </Reveal>
          </>
        )}
        {page.form && page.kind !== "appointment" && (
          <>
          <span id="enquiry" className="anchor-offset" />
          <Reveal className={`contact-panel${page.featuredForm ? " contact-panel-primary" : ""}`}>
            <div>
              <p className="eyebrow">SEND AN ENQUIRY</p>
              <h2>Let’s start with a conversation.</h2>
              <p>Submitting opens a WhatsApp draft. You decide whether to send it.</p>
            </div>
            <EnquiryForm kind={page.kind ?? "general"} />
          </Reveal>
          </>
        )}
        {page.contact && (
          <Reveal className="contact-map-section">
            <div className="contact-map-heading">
              <div>
                <p className="eyebrow">FIND US</p>
                <h2>{page.contact.mapTitle}</h2>
                <p>{page.contact.address}</p>
              </div>
              <a className="text-link" href={page.contact.directionsUrl} target="_blank" rel="noreferrer">
                Get directions <ArrowUpRight size={16} />
              </a>
            </div>
            <iframe
              className="contact-map"
              title="Map showing SheCanScan at Bhutani Technopark, Noida"
              src={page.contact.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        )}
        <Reveal className="related">
          <p className="eyebrow">KEEP EXPLORING</p>
          <div className="related-grid">
            {(relatedMap[page.slug] ?? []).map((key) => {
              const r = relatedInfo[key];
              return (
                <GlowLink key={key} href={r.href} className="related-card">
                  <strong>{r.title}</strong>
                  <span>{r.text}</span>
                  <ArrowUpRight size={18} />
                </GlowLink>
              );
            })}
          </div>
        </Reveal>
        {!page.noReviewNote && (
          <p className="review-banner">
            Information on this page is general and may require Medical Director
            or business approval before launch.
          </p>
        )}
      </section>
    </main>
  );
}
