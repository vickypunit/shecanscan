"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X, Phone, MessageCircle, Mail, MapPin, ArrowUp, ArrowUpRight } from "lucide-react";
import { team } from "@/data/team";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig, whatsappHref } from "@/data/site";
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);
  return (
    <>
      <div className="announcement">
        <span className="announce-pill">Opening soon</span>
        <span className="announce-text">{siteConfig.announcement}</span>
        <a href={whatsappHref("Hello, please share updates about SheCanScan.")}>
          Get updates <span aria-hidden="true">→</span>
        </a>
      </div>
      <header className={scrolled ? "header header-scrolled" : "header"}>
        <Link href="/" className="brand" aria-label="SheCanScan home">
          <Image
            className="brand-logo"
            src="/logo/shecanscan-logo-transparent.png"
            alt="SheCanScan by SheWings Healthcare"
            width={934}
            height={363}
            loading="eager"
            priority
          />
        </Link>
        <div className="header-tools">
          <ThemeToggle />
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <button
            className="nav-scrim"
            type="button"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
          />
        )}
        <nav
          id="main-navigation"
          className={open ? "nav nav-open" : "nav"}
          aria-label="Main navigation"
        >
          <Link href="/" onClick={() => setOpen(false)}>
            Home
          </Link>
          {siteConfig.navigation.map((x) => (
            <Link key={x.href} href={x.href} onClick={() => setOpen(false)}>
              {x.label}
            </Link>
          ))}
          <Link className="button button-small" href="/book-appointment/" onClick={() => setOpen(false)}>
            Book your slot
          </Link>
        </nav>
      </header>
    </>
  );
}
export function Footer() {
  const tel = `tel:${siteConfig.phoneDisplay.replaceAll(" ", "")}`;
  return (
    <footer className="footer">
      <div className="footer-cta">
        <div>
          <p className="eyebrow">STAY IN THE LOOP</p>
          <h2>Be the first to know when we open.</h2>
          <p>Register your interest and we will share updates as our center gets ready.</p>
        </div>
        <a className="button" href={whatsappHref("Hello, please share updates about SheCanScan.")}>
          Get opening updates <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="footer-main">
        <div className="footer-about">
          <Link href="/" className="brand footer-brand" aria-label="SheCanScan home">
            <Image
              className="brand-logo"
              src="/logo/shecanscan-logo-transparent.png"
              alt="SheCanScan by SheWings Healthcare"
              width={934}
              height={363}
            />
          </Link>
          <p className="footer-tag">Clear information, attentive care, and preventive health designed around women.</p>
          <p className="muted">A SheWings Healthcare initiative · Center under construction · Enquiries only</p>
          <Link href="/our-team/" className="footer-team" aria-label="Meet the team">
            <span className="footer-avatars">
              {team.map((t) => (
                <Image key={t.name} src={t.image} alt="" width={48} height={48} unoptimized />
              ))}
            </span>
            <span>Meet the team <ArrowUpRight size={14} /></span>
          </Link>
        </div>

        <div>
          <strong>Explore</strong>
          {siteConfig.navigation.map((x) => (
            <Link key={x.href} href={x.href}>{x.label}</Link>
          ))}
          <Link href="/corporate-wellness/">Corporate wellness</Link>
          <Link href="/clients/">Collaborations</Link>
          <Link href="/book-appointment/">Book your slot</Link>
        </div>

        <div>
          <strong>Screenings</strong>
          <Link href="/screenings/breast-health/">Breast health</Link>
          <Link href="/screenings/cervical-health/">Cervical health</Link>
          <Link href="/packages/">Packages</Link>
          <Link href="/memberships/">Memberships</Link>
          <strong className="footer-sub">Legal</strong>
          <Link href="/privacy-policy/">Privacy policy</Link>
          <Link href="/terms-and-conditions/">Terms and conditions</Link>
          <Link href="/medical-disclaimer/">Medical disclaimer</Link>
        </div>

        <div className="footer-contact">
          <strong>Get in touch</strong>
          <a href={tel}><span className="fc-icon"><Phone size={16} /></span>{siteConfig.phoneDisplay}</a>
          <a href={`mailto:${siteConfig.email}`}><span className="fc-icon"><Mail size={16} /></span>{siteConfig.email}</a>
          <a href={whatsappHref()}><span className="fc-icon"><MessageCircle size={16} /></span>WhatsApp us</a>
          <span className="fc-static"><span className="fc-icon"><MapPin size={16} /></span>Bhutani Technopark, Sector 127, Noida</span>
        </div>
      </div>

      <p className="disclaimer">{siteConfig.disclaimer}</p>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} SheWings Healthcare. All rights reserved.</span>
        <button
          className="to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          Back to top <ArrowUp size={15} />
        </button>
      </div>
    </footer>
  );
}
export function MobileActions() {
  return (
    <div className="mobile-actions">
      <a href={`tel:${siteConfig.phoneDisplay.replaceAll(" ", "")}`}>
        <Phone size={17} /> Call
      </a>
      <a href={whatsappHref()}>
        <MessageCircle size={17} /> WhatsApp
      </a>
    </div>
  );
}
