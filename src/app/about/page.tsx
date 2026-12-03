import Image from "next/image";
import "./about.css";
import "@/components/pdf-content.css";

// Content of this page (from SheCanScan_final.pdf)
const aboutHero = {
  "title": "Because caring for women shouldn’t feel clinical, cold, or rushed.",
  "lead": "We created an elite boutique women’s screening sanctuary that feels like coming home, pairing world-class preventive diagnostics with unhurried warmth, mindful recovery, and genuine human attention. [keyword: human ;)]"
};
const story = {
  "kicker": "OUR STORY",
  "paragraphs": [
    "For most women, getting a health checkup means bracing for an exhausting day: sterile waiting rooms, harsh fluorescent lights, hurried five-minute appointments, and a nagging feeling that no one is truly listening. Even when something feels off in your body, it is far too common to walk out with a vague “everything looks normal” and zero real clarity!"
  ],
  "statement": "We built SheCanScan because women deserve a completely different standard of care.",
  "after": "Every single detail of our centre was designed with patience, empathy, and intention. Instead of a crowded hospital, you step into a serene, soft-lit boutique sanctuary built exclusively for women. Here, you aren’t rushed from room to room—you are welcomed, heard, and guided through a deeply personal diagnostic experience at a pace that respects both your body and your time.",
  "wholeWoman": "Whole-Woman Care Designed Around Your Life"
};
const howWeCare = {
  "title": "How We Care",
  "text": "At SheCanScan, we look at the whole woman, connecting high-precision physical diagnostics with hormonal clarity and mental stillness:",
  "items": [
    {
      "label": "Focused Preventive Screening:",
      "text": "High-precision, pain-free breast and cervical cancer screenings led by compassionate female gynaecologists, engineered for early detection and total peace of mind."
    },
    {
      "label": "Hormones & Mindful Balance:",
      "text": "Deep hormone mapping paired with personalized nutrition, lifestyle guidance, and recovery plans tailored uniquely to your body."
    }
  ]
};
const different = {
  "title": "What Makes Us Different",
  "items": [
    {
      "label": "A Home, Not a Hospital:",
      "text": "Soft pastel suites, plush robes, calming infusions, and a serene, ultra-hygienic boutique environment."
    },
    {
      "label": "No-See, No-Touch Privacy:",
      "text": "100% all-attentive clinical staff and non-invasive, contactless thermal technology designed to protect your modesty and comfort."
    },
    {
      "label": "Unhurried Consultations:",
      "text": "Our specialists take every question seriously and explain your results in clear, everyday language—zero confusing medical jargon."
    },
    {
      "label": "Built Around Women’s Lives:",
      "text": "Designed specifically so women feel seen, celebrated, and cared for as human beings, never rushed like a token number."
    }
  ],
  "closing": "Built around women’s lives: made specially for women, so that they can acknowledge themselves as a human and not just a human."
};
const mission = {
  "title": "Our Mission & Pillars",
  "missionLabel": "Our Mission:",
  "mission": "To make women’s preventive healthcare accessible, dignified, and reassuring through awareness, education, and early detection—empowering women to prioritize their lifelong wellbeing.",
  "pillarsLabel": "Four Core Pillars:",
  "pillars": [
    "Women’s Health Awareness",
    "Preventive Screening Awareness",
    "Breast & Cervical Health Education",
    "Informed Healthcare Decisions"
  ]
};

const founder = {
  "kicker": "OUR FOUNDER’S POV",
  "quote": "Women’s health has always been the most ignored area.",
  "paragraphs": [
    "When we created SheCanScan, we asked one simple question: What would healthcare look like if women experienced the same ease, respect, and attentiveness they deserve in every other part of life?",
    "So we put our hearts on the line and built a sanctuary where clinical science and calming aesthetics come together—an elite, women-first center where women are heard, cared for, looked out for, and screened seriously, not performatively.",
    "Women are finally putting their own health first, and we are here to make sure outdated, intimidating healthcare never stands in their way again."
  ],
  "name": "Madan Mohit Bhardwaj",
  "role": "Founder – SheCanScan"
};


export default function AboutPage() {
  return (
    <main className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-bg" aria-hidden="true">
          <span className="blob blob-a" />
          <span className="blob blob-b" />
          <span className="blob blob-c" />
        </div>
        <div className="about-hero-inner">
          <div className="about-hero-content">
            <h1>{aboutHero.title}</h1>
            <p>{aboutHero.lead}</p>
          </div>

          <div className="about-hero-image">
            <Image
              src="/about.png"
              alt=""
              fill
              priority
              sizes="(max-width: 700px) 100vw, 55vw"
              className="about-doctor-image"
            />
          </div>
        </div>
      </section>

      {/* Our story, how we care, what makes us different */}
      <section className="about-shecanscan" id="about-details">
        <div className="about-shecanscan-inner about-text-only">
          <div className="about-shecanscan-content">
            <span className="about-eyebrow">{story.kicker}</span>
            {story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h2>{story.statement}</h2>
            <p>{story.after}</p>

            <div className="pdf-prose-block">
              <h2>{story.wholeWoman}</h2>
            </div>

            <div className="pdf-prose-block">
              <h3>{howWeCare.title}</h3>
              <p>{howWeCare.text}</p>
              <ul className="pdf-bullets">
                {howWeCare.items.map((b) => (
                  <li key={b.label}><strong>{b.label}</strong> {b.text}</li>
                ))}
              </ul>
            </div>

            <div className="pdf-prose-block">
              <h3>{different.title}</h3>
              <ul className="pdf-bullets">
                {different.items.map((b) => (
                  <li key={b.label}><strong>{b.label}</strong> {b.text}</li>
                ))}
              </ul>
              <p className="pdf-text" style={{ marginTop: 22 }}>{different.closing}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder’s point of view */}
      <section className="founder-pov" aria-labelledby="founder-pov-title">
        <div className="founder-pov-inner">
          <div className="founder-pov-image-wrap">
            <Image
              src="/doctor/madan-mohit-bhardwaj.jpeg"
              alt="Madan Mohit Bhardwaj, Founder of SheCanScan"
              fill
              sizes="(max-width: 700px) 100vw, 42vw"
              className="founder-pov-image"
            />
          </div>

          <div className="founder-pov-content">
            <span className="founder-pov-eyebrow">{founder.kicker}</span>
            <h2 id="founder-pov-title" className="founder-pov-quote">
              “{founder.quote}”
            </h2>
            {founder.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="founder-pov-signature">
              <strong>{founder.name}</strong>
              <span>{founder.role}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & pillars */}
      <section className="about-shecanscan">
        <div className="about-shecanscan-inner about-text-only">
          <div className="about-shecanscan-content">
            <h2>{mission.title}</h2>
            <p><strong>{mission.missionLabel}</strong> {mission.mission}</p>
            <p><strong>{mission.pillarsLabel}</strong></p>
            <div className="about-shecanscan-features">
              {mission.pillars.map((pillar) => (
                <div className="about-feature" key={pillar}>
                  <span>✓</span>
                  <p>{pillar}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
