import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Building2,
  CalendarCheck,
  Crown,
  FileText,
  Gem,
  HeartPulse,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Medal,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { packages } from "@/data/packages";
import { memberships } from "@/data/memberships";
import { services } from "@/data/services";
import { team } from "@/data/team";
import { siteConfig, whatsappHref } from "@/data/site";
import { RibbonMark } from "@/components/ribbon-mark";

export type HeroKind =
  | "story"
  | "topics"
  | "ribbon"
  | "reminders"
  | "pricing"
  | "tiers"
  | "team"
  | "workplace"
  | "network"
  | "contact"
  | "steps"
  | "legal";

export type Tone = "violet" | "rose" | "gold" | "mint" | "indigo";

export type HeroPage = {
  slug: string;
  kicker: string;
  title: string;
  intro: string;
  hero: HeroKind;
  tone: Tone;
  hideVisual?: boolean;
};

type Layout = "split" | "reverse" | "center" | "banner" | "compact";

const layoutFor: Record<HeroKind, Layout> = {
  story: "split",
  topics: "split",
  ribbon: "banner",
  reminders: "reverse",
  pricing: "split",
  tiers: "center",
  team: "center",
  workplace: "reverse",
  network: "split",
  contact: "split",
  steps: "reverse",
  legal: "compact",
};

const crumbLabel: Record<string, string> = {
  about: "About",
  screenings: "Screenings",
  "breast-health": "Breast health",
  "cervical-health": "Cervical health",
  packages: "Packages",
  memberships: "Memberships",
  "our-team": "Our team",
  "corporate-wellness": "Corporate wellness",
  clients: "Collaborations",
  contact: "Contact",
  "book-appointment": "Book your slot",
  "privacy-policy": "Privacy policy",
  "terms-and-conditions": "Terms and conditions",
  "medical-disclaimer": "Medical disclaimer",
};

function Crumbs({ slug }: { slug: string }) {
  const sub = slug === "breast-health" || slug === "cervical-health";
  return (
    <nav className="crumbs hero-in" aria-label="Breadcrumb" style={{ ["--d" as string]: "0s" }}>
      <Link href="/">Home</Link>
      <span>/</span>
      {sub && (
        <>
          <Link href="/screenings/">Screenings</Link>
          <span>/</span>
        </>
      )}
      <strong aria-current="page">{crumbLabel[slug] ?? slug}</strong>
    </nav>
  );
}

function Actions({ kind }: { kind: HeroKind }) {
  if (kind === "legal" || kind === "tiers" || kind === "team") {
    return kind === "legal" ? null : (
      <div className="hero-actions hero-in" style={{ ["--d" as string]: "0.3s" }}>
        <Link className="button" href="/book-appointment/">
          Book your slot <ArrowUpRight size={17} />
        </Link>
      </div>
    );
  }
  if (kind === "contact") {
    return (
      <div className="hero-actions hero-in" style={{ ["--d" as string]: "0.3s" }}>
        <a className="button" href={whatsappHref()}>
          <MessageCircle size={17} /> WhatsApp us
        </a>
        <a className="button button-outline" href="#enquiry">
          Send an enquiry <ArrowUpRight size={17} />
        </a>
      </div>
    );
  }
  if (kind === "steps") {
    return (
      <div className="hero-actions hero-in" style={{ ["--d" as string]: "0.3s" }}>
        <a className="button" href="#enquiry">
          Choose your time <ArrowUpRight size={17} />
        </a>
      </div>
    );
  }
  if (kind === "pricing" || kind === "reminders" || kind === "ribbon" || kind === "topics" || kind === "story") {
    return (
      <div className="hero-actions hero-in" style={{ ["--d" as string]: "0.3s" }}>
        <Link className="button" href="/book-appointment/">
          Book your slot <ArrowUpRight size={17} />
        </Link>
        <Link className="button button-outline" href={kind === "pricing" ? "/memberships/" : "/screenings/"}>
          {kind === "pricing" ? "View memberships" : "Explore screenings"} <ArrowUpRight size={17} />
        </Link>
      </div>
    );
  }
  return (
    <div className="hero-actions hero-in" style={{ ["--d" as string]: "0.3s" }}>
      <Link className="button" href="/book-appointment/">
        Book your slot <ArrowUpRight size={17} />
      </Link>
      <Link className="button button-outline" href="/our-team/">
        Meet the team <ArrowUpRight size={17} />
      </Link>
    </div>
  );
}

/* ---------- Visuals ---------- */

function StoryVisual() {
  const chips = ["Clear information", "Highly experienced doctors", "Informed choices"];
  return (
    <div className="pv pv-story" aria-hidden="true">
      <span className="ring ring-1" />
      <span className="ring ring-2" />
      <span className="ring ring-3" />
      <div className="pv-core">
        <HeartPulse size={46} strokeWidth={1.4} />
      </div>
      <div className="orbit">
        {chips.map((c, i) => (
          <span key={c} className={`orbit-chip oc-${i + 1}`}>
            <i>{c}</i>
          </span>
        ))}
      </div>
    </div>
  );
}

function TopicsVisual() {
  return (
    <div className="pv pv-topics">
      {services.map((s, i) => (
        <Link href={s.href} key={s.title} className={`topic-card topic-${i + 1}`}>
          <span className="topic-icon">{i === 0 ? <RibbonMark size={26} /> : <ShieldCheck size={26} />}</span>
          <small>0{i + 1}</small>
          <strong>{s.title}</strong>
          <span className="topic-go">
            Read more <ArrowUpRight size={15} />
          </span>
        </Link>
      ))}
      <span className="pv-sparkle ps-1"><Sparkles size={22} /></span>
    </div>
  );
}

function ReminderVisual() {
  const items = [
    ["A result is not a diagnosis", "It is one step in a wider conversation."],
    ["Ask a qualified professional", "They can explain what results mean."],
    ["Follow-up is decided together", "Next steps depend on your health history."],
  ];
  return (
    <div className="pv pv-reminders">
      {items.map(([t, d], i) => (
        <div className={`reminder reminder-${i + 1}`} key={t}>
          <span className="reminder-n">{i + 1}</span>
          <div>
            <strong>{t}</strong>
            <p>{d}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function PricingVisual() {
  const list = packages.slice(0, 3);
  return (
    <div className="pv pv-pricing" aria-label="Packages">
      {list.map((p, i) => (
        <div className={`fan-card fan-${i + 1}`} key={p.name}>
          <small>{String(i + 1).padStart(2, "0")}</small>
          <strong>{p.name}</strong>
          <span className={p.price.startsWith("₹") ? "fan-price" : "fan-price fan-price-text"}>{p.price}</span>
          <i />
        </div>
      ))}
    </div>
  );
}

function TiersVisual() {
  const icons = [Medal, Crown, Gem];
  return (
    <div className="pv pv-tiers">
      {memberships.map((m, i) => {
        const Icon = icons[i] ?? Medal;
        return (
          <div className={`medal medal-${i + 1}`} key={m.name}>
            <span className="medal-disc">
              <Icon size={34} strokeWidth={1.5} />
            </span>
            <strong>{m.name}</strong>
            <small>{m.term}</small>
          </div>
        );
      })}
    </div>
  );
}

function TeamVisual() {
  return (
    <div className="pv pv-team">
      {team.map((t, i) => (
        <Link href="/our-team/#team" key={t.name} className={`avatar-pill ap-${i + 1}`}>
          <span className="avatar-img">
            <Image src={t.image} alt={`Photo of ${t.name}`} width={240} height={240} unoptimized loading="eager" />
          </span>
          <strong>{t.name}</strong>
        </Link>
      ))}
    </div>
  );
}

function WorkplaceVisual() {
  const tiles = [
    [Building2, "Your organisation"],
    [Users, "Your people"],
    [HeartPulse, "Thoughtful conversations"],
    [ShieldCheck, "Women-focused wellness"],
  ] as const;
  return (
    <div className="pv pv-work">
      {tiles.map(([Icon, label], i) => (
        <div className={`work-tile wt-${i + 1}`} key={label}>
          <span><Icon size={26} /></span>
          <strong>{label}</strong>
        </div>
      ))}
    </div>
  );
}

function NetworkVisual() {
  return (
    <div className="pv pv-network" aria-hidden="true">
      <svg viewBox="0 0 420 380" className="net-svg">
        {[
          [70, 70],
          [350, 70],
          [70, 310],
          [350, 310],
        ].map(([x, y], i) => (
          <g key={i}>
            <line x1="210" y1="190" x2={x} y2={y} className="net-line" />
            <circle cx={x} cy={y} r="34" className="net-node" />
            <text x={x} y={y + 5} textAnchor="middle" className="net-q">?</text>
          </g>
        ))}
        <circle cx="210" cy="190" r="58" className="net-core-ring" />
      </svg>
      <div className="net-core">
        <HeartPulse size={34} strokeWidth={1.5} />
        <strong>SheCanScan</strong>
      </div>
      <span className="net-caption">Your organisation could be here</span>
    </div>
  );
}

function ContactVisual() {
  const tel = `tel:${siteConfig.phoneDisplay.replaceAll(" ", "")}`;
  const rows = [
    { href: tel, icon: Phone, label: "Call", value: siteConfig.phoneDisplay },
    { href: whatsappHref(), icon: MessageCircle, label: "WhatsApp", value: "Chat with us" },
    { href: `mailto:${siteConfig.email}`, icon: Mail, label: "Email", value: siteConfig.email },
  ];
  return (
    <div className="pv pv-contact">
      {rows.map((r, i) => (
        <a className={`quick quick-${i + 1}`} href={r.href} key={r.label}>
          <span className="quick-icon"><r.icon size={22} /></span>
          <span className="quick-text"><small>{r.label}</small><strong>{r.value}</strong></span>
          <ArrowUpRight size={18} />
        </a>
      ))}
      <span className="quick-loc"><MapPin size={15} /> Sector 127, Noida</span>
    </div>
  );
}

function StepsVisual() {
  const steps = [
    [CalendarCheck, "Pick a date and time", "Open slots update live. Booked ones are blocked."],
    [Phone, "Share your details", "Just your name and mobile number."],
    [Mail, "Get your confirmation", "A reference number reaches you by email."],
  ] as const;
  return (
    <div className="pv pv-steps">
      <span className="steps-line" />
      {steps.map(([Icon, t, d], i) => (
        <div className={`step step-${i + 1}`} key={t}>
          <span className="step-dot"><Icon size={20} /></span>
          <div>
            <small>STEP {i + 1}</small>
            <strong>{t}</strong>
            <p>{d}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function LegalVisual({ slug }: { slug: string }) {
  const Icon = slug === "privacy-policy" ? ShieldCheck : slug === "terms-and-conditions" ? FileText : Info;
  return (
    <div className="legal-icon" aria-hidden="true">
      <span className="legal-ring" />
      <Icon size={40} strokeWidth={1.4} />
    </div>
  );
}

/* ---------- Hero ---------- */

export function PageHero({ page }: { page: HeroPage }) {
  const layout = layoutFor[page.hero];
  const bannerVisual = page.hero === "ribbon";
  return (
    <section className={`page-hero ph ph-${layout}`} data-tone={page.tone} data-hero={page.hero}>
      <div className="hero-bg" aria-hidden="true">
        <span className="blob blob-a" />
        <span className="blob blob-b" />
        {layout !== "compact" && <span className="blob blob-c" />}
      </div>

      {bannerVisual && (
        <div className="ribbon-watermark" aria-hidden="true">
          <RibbonMark size={420} />
        </div>
      )}

      <div className="page-hero-copy">
        <Crumbs slug={page.slug} />
        {page.hero === "legal" && <LegalVisual slug={page.slug} />}
        {page.kicker && (
          <p className="eyebrow hero-in" style={{ ["--d" as string]: "0.05s" }}>
            <span className="eyebrow-dot" /> {page.kicker}
          </p>
        )}
        <h1 className="hero-in" style={{ ["--d" as string]: "0.12s" }}>{page.title}</h1>
        {page.intro && <p className="lead hero-in" style={{ ["--d" as string]: "0.22s" }}>{page.intro}</p>}
        <Actions kind={page.hero} />
      </div>

      {page.hero === "story" && <StoryVisual />}
      {page.hero === "topics" && <TopicsVisual />}
      {page.hero === "reminders" && <ReminderVisual />}
      {page.hero === "pricing" && <PricingVisual />}
      {page.hero === "tiers" && <TiersVisual />}
      {page.hero === "team" && !page.hideVisual && <TeamVisual />}
      {page.hero === "workplace" && <WorkplaceVisual />}
      {page.hero === "network" && <NetworkVisual />}
      {page.hero === "contact" && <ContactVisual />}
      {page.hero === "steps" && <StepsVisual />}
    </section>
  );
}
