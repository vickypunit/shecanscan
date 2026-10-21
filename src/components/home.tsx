import {
  ArrowUpRight,
  HeartPulse,
  Building2,
  MessageCircle,
  Users,
  CalendarCheck,
  Lightbulb,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { whatsappHref } from "@/data/site";
import { serviceImages } from "@/data/services";
import { packages } from "@/data/packages";
import { memberships, membershipNote } from "@/data/memberships";
import { faqs } from "@/data/faqs";
import { Reveal } from "@/components/reveal";
import { TeamShowcase } from "@/components/team-showcase";
import { HeroVisual } from "@/components/hero-visual";
import "./home-premium.css";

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

export function HomePage() {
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
          <p className="eyebrow hero-in" style={{ ["--d" as string]: "0s" }}>
            <span className="eyebrow-dot" /> WOMEN-FOCUSED PREVENTIVE HEALTHCARE
          </p>
          <h1 className="hero-in" style={{ ["--d" as string]: "0.1s" }}>
            Early Detection. <span className="grad-text">Better Outcomes.</span>{" "}
            Healthier Lives.
          </h1>
          <p className="lead hero-in" style={{ ["--d" as string]: "0.2s" }}>
            A more considered approach to women’s preventive health—built around
            clear information, respectful care and informed choices.
          </p>
          <div className="hero-actions hero-in" style={{ ["--d" as string]: "0.3s" }}>
            <ButtonLink href={whatsappHref("Hello, I would like to learn about SheCanScan.")}>
              Start a conversation
            </ButtonLink>
            <ButtonLink href="/screenings/" secondary>
              Explore screenings
            </ButtonLink>
          </div>
          <p className="hero-foot hero-in" style={{ ["--d" as string]: "0.4s" }}>
            <span className="status-dot" /> Our center is under construction.
            Enquiries do not confirm an appointment.
          </p>
        </div>

        <HeroVisual
          images={{
            centre: "/hero/Pastel Lavender Medical Scanner.png",
            right: "/hero/gentle heart shape.png",
            left: "/hero/pastel-womens-health-clinic.png",
          }}
        />
      </section>

      {/* QUICK ACTIONS */}
      <Reveal className="hx-quick">
        {[
          { icon: CalendarCheck, title: "Book your slot", text: "Pick a date and time that suits you", href: "/book-appointment/" },
          { icon: MessageCircle, title: "Chat on WhatsApp", text: "Quick answers from our team", href: whatsappHref("Hello, I would like to learn about SheCanScan.") },
          { icon: Stethoscope, title: "Explore screenings", text: "Breast and cervical health", href: "/screenings/" },
        ].map(({ icon: Icon, title, text, href }) => (
          <Link className="hx-quick-item" href={href} key={title}>
            <span className="hx-quick-icon"><Icon size={22} /></span>
            <span className="hx-quick-text"><strong>{title}</strong><small>{text}</small></span>
            <ArrowUpRight className="hx-quick-arrow" size={18} />
          </Link>
        ))}
      </Reveal>

      {/* INTRO */}
      <Reveal className="section hx-intro">
        <div className="hx-intro-media">
          <div className="hx-arch">
            <Image src="/our%20services/Warm%20Wellness%20Consultation.webp" alt="A caring consultation at SheCanScan" fill sizes="(max-width: 900px) 90vw, 520px" unoptimized />
          </div>
          <span className="hx-float hx-float-a"><Sparkles size={16} /> Respectful guidance</span>
          <span className="hx-float hx-float-b"><ShieldCheck size={16} /> Informed choices</span>
        </div>
        <div className="hx-intro-copy">
          <p className="eyebrow">A DIFFERENT KIND OF CARE</p>
          <h2>
            Health conversations that begin with <em>you.</em>
          </h2>
          <p className="hx-intro-text">
            SheCanScan is being created by SheWings Healthcare as a dedicated
            women-focused cancer screening center. Our aim is to make preventive
            health feel easier to approach, with clear explanations, thoughtful
            guidance and space for your questions.
          </p>
          <div className="hx-pillars">
            {[
              { icon: Lightbulb, title: "Clear information", text: "Plain, jargon-free explanations." },
              { icon: HeartHandshake, title: "Respectful care", text: "Guidance that listens first." },
              { icon: ShieldCheck, title: "Informed choices", text: "You decide the next step." },
            ].map(({ icon: Icon, title, text }) => (
              <div className="hx-pillar" key={title}>
                <span><Icon size={20} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>
          <ButtonLink href="/about/">About SheCanScan</ButtonLink>
        </div>
      </Reveal>

      {/* GETTING STARTED */}
      <section className="section steps-section">
        <Reveal className="steps-head">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Getting started is simple.</h2>
          <p className="section-sub">Our center is getting ready. For now, the first step is a conversation.</p>
        </Reveal>
        <div className="how-grid">
          {[
            {
              icon: MessageCircle,
              title: "Reach out",
              text: "Message us on WhatsApp, call or send an email, whichever is easiest for you.",
              images: ["/how%20it%20works/Pastel%20Healthcare%20Messaging%20on%20Smartphone.webp"],
            },
            {
              icon: Users,
              title: "Talk with our team",
              text: "Ask your questions and register your interest at your own pace.",
              images: [
                "/how%20it%20works/Warm%20Welcome%20at%20the%20Pastel%20Clinic%20Reception.webp",
                "/how%20it%20works/Discuss%20Screening%20Options%20with%20a%20Doctor.webp",
                "/how%20it%20works/Receive%20Clear%20Information.webp",
              ],
            },
            {
              icon: CalendarCheck,
              title: "Choose your next step",
              text: "Enquiries do not confirm an appointment. You decide what happens next.",
              images: ["/how%20it%20works/Plan%20a%20Visit%20When%20the%20Center%20Opens.webp"],
            },
          ].map(({ icon: Icon, title, text, images }, i) => (
            <Reveal key={title} delay={i * 0.12}>
              <article className="how-card">
                <div className={images.length > 1 ? "how-photo how-photo-collage" : "how-photo"}>
                  <div className="how-photo-main">
                    <Image src={images[0]} alt="" fill sizes="(max-width: 700px) 88vw, 34vw" unoptimized />
                  </div>
                  {images.length > 1 && (
                    <div className="how-photo-stack" aria-hidden="true">
                      {images.slice(1).map((image) => (
                        <div className="how-photo-mini" key={image}>
                          <Image src={image} alt="" fill sizes="120px" unoptimized />
                        </div>
                      ))}
                    </div>
                  )}
                  <span className="how-num">{`0${i + 1}`}</span>
                </div>
                <div className="how-card-body">
                  <span className="how-icon"><Icon size={21} /></span>
                  <div>
                    <span className="how-step-label">STEP 0{i + 1}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PACKAGES */}
      <section className="section pk">
        <Reveal className="pk-head">
          <p className="eyebrow">PLANNING YOUR NEXT STEP</p>
          <h2>
            Options designed around <em>your needs.</em>
          </h2>
          <p className="section-sub">
            Package and membership details are still being finalized.
          </p>
        </Reveal>

        <div className="pk-grid">
          {packages.slice(0, 3).map((pkg, i) => (
            <Reveal className="pk-cell" delay={i * 0.12} key={pkg.name}>
              <article className={i === 1 ? "pk-card pk-card-featured" : "pk-card"}>
                <span className="pk-index">{`0${i + 1}`}</span>
                {i === 1 && <span className="pk-flag">Featured option</span>}
                <p className="pk-label">Screening package</p>
                <h3>{pkg.name}</h3>
                <p className="pk-price">
                  <span>₹</span>
                  {pkg.price.replace("₹", "")}
                </p>
                <p className="pk-note">{pkg.note}</p>
                <Link className="pk-btn" href="/contact/">
                  Ask for details <ArrowUpRight size={17} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="pk-extra">
          {packages.slice(3).map((pkg, i) => (
            <Reveal className="pk-cell" delay={i * 0.1} key={pkg.name}>
              <article className="pk-extra-card">
                <span className="pk-extra-icon">{i === 0 ? <HeartPulse size={24} /> : <Sparkles size={24} />}</span>
                <div className="pk-extra-body">
                  <h3>{pkg.name}</h3>
                  <p>{pkg.note}</p>
                </div>
                <div className="pk-extra-side">
                  <strong className={pkg.price.startsWith("₹") ? "" : "pk-tbc"}>{pkg.price}</strong>
                  <Link href="/contact/">
                    Ask for details <ArrowUpRight size={15} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="pk-help">
          <div>
            <h3>Not sure which option fits you?</h3>
            <p>Talk to our team and we will help you understand your choices, with no pressure.</p>
          </div>
          <ButtonLink href={whatsappHref("Hello, I would like help choosing a SheCanScan option.")}>
            Ask on WhatsApp
          </ButtonLink>
        </Reveal>
        <p className="medical-note">
          Prices and inclusions are unverified planning information and require
          approval before public launch.
        </p>
      </section>

      {/* WHY */}
      <section className="section wy">
        <div className="wy-grid">
          <Reveal className="wy-hero">
            <p className="eyebrow">WHY SHECANSCAN</p>
            <h2>
              A calmer, clearer way to engage with <em>preventive health.</em>
            </h2>
            <span className="wy-badge">
              <HeartPulse size={18} /> Care with intention
            </span>
            <div className="wy-hero-img">
              <Image src="/hero/Pastel Lavender Medical Scanner.png" alt="" fill sizes="(max-width: 960px) 80vw, 420px" unoptimized />
            </div>
          </Reveal>

          <div className="wy-cards">
            {[
              { icon: HeartHandshake, title: "Women-focused center", text: "A dedicated center currently in development by SheWings Healthcare.", image: "/hero/pastel-womens-health-clinic.png" },
              { icon: Lightbulb, title: "Informed conversations", text: "Information designed to support informed conversations.", image: "/how%20it%20works/Receive%20Clear%20Information.webp" },
              { icon: ShieldCheck, title: "Qualified professionals", text: "Screening choices discussed with qualified professionals.", image: "/our%20services/Warm%20Medical%20Consultation%20with%20Health%20Dashboard.webp" },
            ].map(({ icon: Icon, title, text, image }, i) => (
              <Reveal className="wy-cell" delay={i * 0.1} key={title}>
                <article className="wy-card">
                  <div className="wy-card-img">
                    <Image src={image} alt="" fill sizes="(max-width: 640px) 90vw, 200px" unoptimized />
                  </div>
                  <div className="wy-card-body">
                    <div className="wy-card-top">
                      <span className="wy-icon"><Icon size={22} /></span>
                      <span className="wy-num">{`0${i + 1}`}</span>
                    </div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <p className="wy-note">
          “India’s First All Women Cancer Screening Center” is brand-supplied
          positioning and has not been independently verified.
        </p>
      </section>

      {/* SERVICES MARQUEE */}
      <section className="section services-section" id="our-services" aria-labelledby="services-heading">
        <Reveal className="section-top">
          <div>
            <p className="eyebrow">OUR SERVICES</p>
            <h2 id="services-heading">Start with what matters to you.</h2>
          </div>
          <Link className="text-link" href="/screenings/">
            View all screening information <ArrowUpRight size={16} />
          </Link>
        </Reveal>
        <div className="services-marquee" aria-label="Explore our health information topics">
          <div className="services-marquee-track">
            {[false, true].map((isDuplicate) => (
              <div className="services-marquee-group" key={String(isDuplicate)} aria-hidden={isDuplicate}>
                {serviceImages.map((item, i) => (
                  <article
                    className="service-marquee-card"
                    key={item.image}
                    tabIndex={isDuplicate ? -1 : undefined}
                  >
                    <div className="service-marquee-image">
                      <Image src={item.image} alt={item.title} fill sizes="(max-width: 700px) 78vw, 420px" unoptimized />
                      <span className="service-image-number">{String(i + 1).padStart(2, "0")}</span>
                      <span className="service-image-title">{item.title}</span>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIPS */}
      <section className="section hx-tiers-section">
        <Reveal className="section-top">
          <div>
            <p className="eyebrow">ONGOING PREVENTIVE CARE</p>
            <h2>Explore planned memberships.</h2>
            <p className="section-sub">{membershipNote}</p>
          </div>
          <Link className="text-link" href="/memberships/">
            View membership plans <ArrowUpRight size={16} />
          </Link>
        </Reveal>
        <div className="hx-tiers">
          {memberships.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1}>
              <article className={m.highlight ? "hx-tier hx-tier-featured" : "hx-tier"}>
                {m.highlight && <span className="hx-tier-ribbon">Most popular</span>}
                <span className="hx-tier-tag">Planned option</span>
                <h3>{m.name}</h3>
                <p className="hx-tier-term">{m.term}</p>
                <p className="hx-tier-price">{m.price}</p>
                <Link className="hx-tier-link" href="/memberships/">
                  Ask for details <ArrowUpRight size={16} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section className="section team-section">
        <Reveal className="section-top">
          <div>
            <p className="eyebrow">THE PEOPLE BEHIND THE MISSION</p>
            <h2>Care is personal.</h2>
            <p className="section-sub">Tap a photo to open the full profile.</p>
          </div>
          <Link className="text-link" href="/our-team/">
            Meet the team <ArrowUpRight size={16} />
          </Link>
        </Reveal>
        <Reveal>
          <TeamShowcase />
        </Reveal>
      </section>

      {/* CORPORATE */}
      <Reveal>
        <section className="corporate-cta">
          <div>
            <Building2 size={30} />
            <p className="eyebrow">FOR ORGANISATIONS</p>
            <h2>Bring thoughtful health conversations to your workplace.</h2>
            <p>Discuss a women’s wellness initiative tailored to your organisation.</p>
          </div>
          <ButtonLink href="/corporate-wellness/">Corporate wellness enquiries</ButtonLink>
        </section>
      </Reveal>

      {/* FAQ */}
      <section className="section faq-section">
        <Reveal>
          <p className="eyebrow">GOOD TO KNOW</p>
          <h2>Frequently asked questions</h2>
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
            <p className="eyebrow">WE’RE GETTING READY</p>
            <h2>Have a question? We’re listening.</h2>
            <p>
              Reach out to learn more or register your interest while our center
              is under construction.
            </p>
          </div>
          <div className="hero-actions">
            <ButtonLink href={whatsappHref()}>WhatsApp us</ButtonLink>
            <ButtonLink href="/contact/" secondary>
              Contact details
            </ButtonLink>
          </div>
        </section>
      </Reveal>
      <p className="review-banner">
        Medical content on this website must be reviewed by the Medical Director
        before launch.
      </p>
    </main>
  );
}
