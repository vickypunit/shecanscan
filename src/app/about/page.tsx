
import Image from "next/image";
import "./about.css";

export default function AboutPage() {
  return (
    <main className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-inner">
          <div className="about-hero-content">
            <span className="about-eyebrow">
              ABOUT SHECANSCAN
            </span>

            <h1>
              A Healthier Future
              <br />
              <span>Starts with Awareness.</span>
            </h1>

            <p>
              We believe every woman deserves access to
              health awareness and information that helps
              her make informed decisions about her wellbeing.
            </p>

            <a href="#about-details" className="about-hero-button">
              Discover Our Mission <span>→</span>
            </a>
          </div>
          

          <div className="about-hero-image">
            <Image
              src="/about.png"
              alt="Healthcare professional consulting a woman"
              fill
              priority
              sizes="(max-width: 700px) 100vw, 55vw"
              className="about-doctor-image"
            />
          </div>
        </div>
        
      </section>

      {/* About SheCanScan - Text Only */}
      <section className="about-shecanscan" id="about-details">
        <div className="about-shecanscan-inner about-text-only">
          <div className="about-shecanscan-content">
            <span className="about-eyebrow">
              ABOUT SHECANSCAN
            </span>

            <h2>
              Empowering Women Through{" "}
              <span>Health Awareness.</span>
            </h2>

            <p>
              SheCanScan is a women-focused preventive
              healthcare initiative by SheWings Healthcare.
              It aims to spread awareness about women&apos;s
              health and encourage women to take proactive
              steps towards their wellbeing.
            </p>

            <p>
              SheCanScan focuses on breast health, cervical
              health, and preventive screening awareness.
              It helps women understand the importance of
              regular health check-ups and making informed
              decisions with guidance from qualified
              healthcare professionals.
            </p>

            {/* Key Features */}
            <div className="about-shecanscan-features">
              <div className="about-feature">
                <span>✓</span>
                <p>Women&apos;s Health Awareness</p>
              </div>

              <div className="about-feature">
                <span>✓</span>
                <p>Preventive Screening Awareness</p>
              </div>

              <div className="about-feature">
                <span>✓</span>
                <p>Breast and Cervical Health Education</p>
              </div>

              <div className="about-feature">
                <span>✓</span>
                <p>Informed Healthcare Decisions</p>
              </div>
            </div>

            {/* Our Mission */}
            <div className="about-shecanscan-mission">
              <h3>Our Mission</h3>
              <p>
                To make women&apos;s preventive healthcare
                more accessible through awareness and
                education, helping women prioritise their
                health and wellbeing.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
