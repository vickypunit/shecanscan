import {
  ArrowUpRight,
  HeartHandshake,
  HeartPulse,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { whatsappHref } from "@/data/site";
import { serviceImages, services } from "@/data/services";
import { packages } from "@/data/packages";
import { faqs } from "@/data/faqs";
import { memberships } from "@/data/memberships";
import { Reveal } from "@/components/reveal";
import { StepsScroller } from "@/components/steps-scroller";
import { TeamShowcase } from "@/components/team-showcase";
import { HeroVisual } from "@/components/hero-visual";
import "./home-premium.css";
import "./pdf-content.css";

// Content of this page (from SheCanScan_final.pdf)
const hero = {
  "title": "Because “everything looks normal” isn’t an answer.",
  "lead": "Because your body deserves more than a rushed ten-minute glance, experience deep-dive imaging, hormone clarity, and genuine, attentive care in a space made to put you at ease."
};
const intro = {
  "paragraphs": [
    "SheCanScan is created by SheWings Healthcare as a dedicated women-focused cancer screening center, which helps to close the gaps between how women feel and how medicine listens.",
    "For decades, women have been conditioned to accept hurried appointments and surface-level answers—a standard of care that too often leaves subtle warning signs missed and health outcomes compromised. So we created SheCanScan, which aims to provide the best medical service and attentive care, with the formula of science, care, and a little bit of classiness, because every royalty deserves the treatment that is rightfully theirs.",
    "Our science works around making things easy for women, so that you feel none of the complexity and trouble. You deserve to understand your own body better than anyone; that’s why we provide:"
  ],
  "list": [
    "Clear information",
    "Highly experienced doctors",
    "Very attentive aesthetics",
    "Informed choices",
    "Proper luxury that hugs you just right"
  ],
  "aside": "(because deep down, all women are pookies at heart~)"
};
const whyExists = {
  "kicker": "WHY SHECANSCAN EXISTS",
  "title": "The Reality of Women’s Preventive Health in India",
  "text": "Wellness is booming, yet preventive healthcare is still left behind. While modern women happily invest in spas, skincare, fitness, and self-care, they consistently delay the checkups that matter most—their breast and cervical screenings. The gap isn’t a lack of care; it’s the intimidating, clinical hospital experience.",
  "stats": [
    {
      "value": "71.5 Cr+",
      "label": "Women in India Today",
      "text": "Massive underserved population needing accessible preventive care"
    },
    {
      "value": "63 Lakh+",
      "label": "Breast Cancer Burden",
      "text": "Prevalence estimate across India, often caught too late"
    },
    {
      "value": "1.3 Cr+",
      "label": "Cervical Health Burden",
      "text": "Women affected by cervical cancer and related conditions"
    }
  ],
  "points": [
    {
      "label": "Why Women Delay Checkups:",
      "text": "Fragmented diagnostic centers, fear of pain or radiation, lack of privacy, and rushed doctors who dismiss early symptoms."
    },
    {
      "label": "The SheCanScan Shift:",
      "text": "The challenge isn’t treatment; it is early detection before cancer becomes life-threatening. By turning screening into a pampering, private, women-led experience, we turn fear into a ritual women actually look forward to."
    }
  ]
};
const gettingStarted = {
  "title": "Getting started is simple.",
  "steps": [
    "Open the website.",
    "Choose your desired elite aesthetic package.",
    "Provide information and enquire.",
    "Now wait, because your care starts with the right call at the right time!",
    "(A secret: you can choose the time at which we reach you!) Shhhhhhh ;)"
  ]
};
const authority = {
  "kicker": "BACKED BY AUTHORITY & GRASSROOTS TRUST",
  "title": "The SheWings Legacy & Clinical Leadership"
};
const spaces = {
  "title": "Your Wellness, Your Way!",
  "sub": "Interactive Guide to Our Screening Spaces",
  "text": "Taking charge of your health shouldn’t feel overwhelming. Explore our specialized care spaces below, each designed to be gentle, radiation-free, and 100% attention-led."
};
const packagesHead = {
  "kicker": "CURATED CARE PACKAGES & MEMBERSHIPS",
  "title": "Transparent, All-Inclusive Preventive Wellness",
  "includedLabel": "What’s Included"
};
const membershipsHead = {
  "title": "Year-Round Protection",
  "text": "Annual Wellness Memberships are also available for year-round priority care:"
};
const finalCta = {
  "title": "Ready to Put Yourself First?",
  "text": "Together, we can create a future where early detection is effortless and prevention is the norm."
};


export function ButtonLink({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link className={secondary ? "button button-outline" : "button"} href={href}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}

const introIcons = [Lightbulb, Stethoscope, Sparkles, ShieldCheck, HeartHandshake];
const statImages = [
  "/hero/pastel-womens-health-clinic.png",
  "/how%20it%20works/Receive%20Clear%20Information.webp",
  "/our%20services/Warm%20Medical%20Consultation%20with%20Health%20Dashboard.webp",
];
const statIcons = [Users, HeartPulse, ShieldCheck];

export function HomePage() {
  const [main, add] = [packages.slice(0, 3), packages[3]];
  return (
    <main id="main">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="blob blob-a" />
          <span className="blob blob-b" />
          <span className="blob blob-c" />
        </div>
        <div className="hero-copy">
          <h1 className="hero-in" style={{ ["--d" as string]: "0.1s" }}>
            Because <span className="grad-text">{hero.title.replace("Because ", "")}</span>
          </h1>
          <p className="lead hero-in" style={{ ["--d" as string]: "0.2s" }}>
            {hero.lead}
          </p>
          <div className="hero-actions hero-in" style={{ ["--d" as string]: "0.3s" }}>
            <ButtonLink href="/book-appointment/">Book your slot</ButtonLink>
            <ButtonLink href={whatsappHref()} secondary>
              WhatsApp us
            </ButtonLink>
          </div>
        </div>

        <HeroVisual
          images={{
            centre: "/hero/Pastel Lavender Medical Scanner.png",
            right: "/hero/gentle heart shape.png",
            left: "/hero/pastel-womens-health-clinic.png",
          }}
        />
      </section>

      {/* INTRO */}
      <Reveal className="section hx-intro">
        <div className="hx-intro-media">
          <div className="hx-arch">
            <Image src="/our%20services/Warm%20Wellness%20Consultation.webp" alt="" fill sizes="(max-width: 900px) 90vw, 520px" unoptimized />
          </div>
        </div>
        <div className="hx-intro-copy">
          {intro.paragraphs.map((p) => (
            <p className="pdf-text" key={p}>{p}</p>
          ))}
          <div className="hx-pillars">
            {intro.list.map((title, i) => {
              const Icon = introIcons[i];
              return (
                <div className="hx-pillar" key={title}>
                  <span><Icon size={20} /></span>
                  <div><h3>{title}</h3></div>
                </div>
              );
            })}
          </div>
          <p className="pdf-aside">{intro.aside}</p>
          <ButtonLink href="/about/">About SheCanScan</ButtonLink>
        </div>
      </Reveal>

      {/* WHY SHECANSCAN EXISTS */}
      <section className="section wy">
        <div className="wy-grid">
          <Reveal className="wy-hero">
            <p className="eyebrow">{whyExists.kicker}</p>
            <h2>{whyExists.title}</h2>
            <p className="pdf-hero-text">{whyExists.text}</p>
            <div className="wy-hero-img">
              <Image src="/hero/Pastel Lavender Medical Scanner.png" alt="" fill sizes="(max-width: 960px) 80vw, 420px" unoptimized />
            </div>
          </Reveal>

          <div className="wy-cards">
            {whyExists.stats.map((s, i) => {
              const Icon = statIcons[i];
              return (
                <Reveal className="wy-cell" delay={i * 0.1} key={s.label}>
                  <article className="wy-card">
                    <div className="wy-card-img">
                      <Image src={statImages[i]} alt="" fill sizes="(max-width: 640px) 90vw, 200px" unoptimized />
                    </div>
                    <div className="wy-card-body">
                      <div className="wy-card-top">
                        <span className="wy-icon"><Icon size={22} /></span>
                        <span className="wy-num">{`0${i + 1}`}</span>
                      </div>
                      <h3 className="wy-stat">{s.value}</h3>
                      <p><strong className="wy-label">{s.label}</strong>{s.text}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
        <Reveal className="pdf-duo">
          {whyExists.points.map((p) => (
            <div key={p.label}>
              <strong>{p.label}</strong>
              <p>{p.text}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* GETTING STARTED (horizontal scroll) */}
      <section className="section steps-section">
        <StepsScroller title={gettingStarted.title} steps={gettingStarted.steps} />
      </section>

      {/* BACKED BY AUTHORITY / TEAM */}
      <section className="section team-section">
        <Reveal className="section-top">
          <div>
            <p className="eyebrow">{authority.kicker}</p>
            <h2>{authority.title}</h2>
          </div>
          <Link className="text-link" href="/our-team/">
            Meet the team <ArrowUpRight size={16} />
          </Link>
        </Reveal>
        <Reveal>
          <TeamShowcase />
        </Reveal>
      </section>

      {/* SCREENING SPACES */}
      <section className="section services-section" id="our-services">
        <Reveal className="section-top">
          <div>
            <h2>{spaces.title}</h2>
            <p className="section-sub">{spaces.sub}</p>
            <p className="pdf-section-text">{spaces.text}</p>
          </div>
        </Reveal>
        <Reveal className="pdf-space-grid">
          {services.map((s) => (
            <Link className="pdf-space" href={s.href} key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="text-link">Learn more <ArrowUpRight size={16} /></span>
            </Link>
          ))}
        </Reveal>
        <div className="services-marquee" aria-hidden="true" style={{ marginTop: 40 }}>
          <div className="services-marquee-track">
            {[false, true].map((isDuplicate) => (
              <div className="services-marquee-group" key={String(isDuplicate)}>
                {serviceImages.map((item) => (
                  <article className="service-marquee-card services-marquee-card-plain" key={item.image}>
                    <div className="service-marquee-image">
                      <Image src={item.image} alt="" fill sizes="(max-width: 700px) 78vw, 420px" unoptimized />
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="section pk">
        <Reveal className="pk-head">
          <p className="eyebrow">{packagesHead.kicker}</p>
          <h2>{packagesHead.title}</h2>
        </Reveal>

        <div className="pk-grid">
          {main.map((pkg, i) => (
            <Reveal className="pk-cell" delay={i * 0.12} key={pkg.name}>
              <article className={i === 1 ? "pk-card pk-card-featured" : "pk-card"}>
                <span className="pk-index">{`0${i + 1}`}</span>
                <p className="pk-label">{pkg.tier}</p>
                <h3>{pkg.name}</h3>
                <p className="pk-price">
                  <span>₹</span>
                  {pkg.price.replace("₹", "")}
                </p>
                <p className="pk-note">{pkg.note}</p>
                <Link className="pk-btn" href="/packages/">
                  {packagesHead.includedLabel} <ArrowUpRight size={17} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="pk-extra">
          <Reveal className="pk-cell">
            <article className="pk-extra-card">
              <span className="pk-extra-icon"><HeartPulse size={24} /></span>
              <div className="pk-extra-body">
                <h3>{add.name} {add.tier}</h3>
                <p>{add.note}</p>
              </div>
              <div className="pk-extra-side">
                <strong>{add.price}</strong>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* MEMBERSHIPS */}
      <section className="section hx-tiers-section">
        <Reveal className="section-top">
          <div>
            <h2>{membershipsHead.title}</h2>
            <p className="section-sub">{membershipsHead.text}</p>
          </div>
          <Link className="text-link" href="/memberships/">
            Memberships <ArrowUpRight size={16} />
          </Link>
        </Reveal>
        <div className="hx-tiers">
          {memberships.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1}>
              <article className={m.id === "gold" ? "hx-tier hx-tier-featured" : "hx-tier"}>
                <h3>{m.name}</h3>
                <p className="hx-tier-term">{m.term}</p>
                <p className="hx-tier-price">{m.price}</p>
                {m.extra && <p className="hx-tier-term">{m.extra}</p>}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq-section">
        <Reveal>
          <h2>Frequently Asked Questions</h2>
        </Reveal>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.08}>
              <details>
                <summary>
                  {f.q}
                  <span>+</span>
                </summary>
                <p>{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <Reveal>
        <section className="final-cta">
          <div>
            <h2>{finalCta.title}</h2>
            <p>{finalCta.text}</p>
          </div>
          <div className="hero-actions">
            <ButtonLink href="/book-appointment/">Book your slot</ButtonLink>
            <ButtonLink href={whatsappHref()} secondary>
              WhatsApp us
            </ButtonLink>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
