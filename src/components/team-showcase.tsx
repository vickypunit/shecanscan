"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, MessageCircle, Plus, X } from "lucide-react";
import { team } from "@/data/team";
import { whatsappHref } from "@/data/site";

export function TeamShowcase() {
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const open = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setActive(i);
  };
  const close = useCallback(() => {
    setActive(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) => setActive((a) => (a === null ? a : (a + d + team.length) % team.length)),
    [],
  );

  useEffect(() => {
    if (active === null) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  const person = active !== null ? team[active] : null;

  return (
    <>
      <div className="team-grid">
        {team.map((t, i) => (
          <button className="team-tile" key={t.name} onClick={() => open(i)} aria-label={`View profile of ${t.name}`}>
            <div className="team-tile-img">
              <Image src={t.image} alt={`Photo of ${t.name}`} width={720} height={720} unoptimized />
              <span className="team-tile-plus"><Plus size={20} /></span>
            </div>
            <div className="team-tile-info">
              <h3>{t.name}</h3>
              {t.role && <p>{t.role}</p>}
              <span className="team-tile-cta">View profile</span>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {person && active !== null && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          >
            <motion.div
              className="modal"
              role="dialog"
              aria-modal="true"
              aria-label={person.name}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button ref={closeRef} className="modal-close" onClick={close} aria-label="Close profile">
                <X size={20} />
              </button>
              <div className="modal-photo">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={person.name}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Image
                      className="team-profile-image"
                      src={person.image}
                      alt={`Photo of ${person.name}`}
                      width={900}
                      height={900}
                      unoptimized
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="modal-body">
                <p className="eyebrow">
                  <span className="eyebrow-dot" /> {person.kicker ?? `${String(active + 1).padStart(2, "0")} / ${String(team.length).padStart(2, "0")} · OUR TEAM`}
                </p>
                <h2>{person.name}</h2>
                {person.role && <p className="modal-desc"><strong>{person.role}</strong></p>}
                {person.description && <p className="modal-desc">{person.description}</p>}
                {person.additionalDescription && <p className="modal-desc">{person.additionalDescription}</p>}
                {person.quote && <blockquote className="team-profile-quote">{person.quote}</blockquote>}
                {person.details && (
                  <div className={`team-profile-detail-groups${person.details.length > 1 ? " team-profile-detail-groups-multiple" : ""}`}>
                    {person.details.map((group) => (
                      <section className="team-profile-details" aria-label={group.title} key={group.title}>
                        <h3>{group.title}</h3>
                        <ul>
                          {group.items.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                      </section>
                    ))}
                  </div>
                )}
                <div className="modal-actions">
                  <a
                    className="button"
                    href={whatsappHref(`Hello, I would like to know more about ${person.name} and the SheCanScan team.`)}
                  >
                    <MessageCircle size={17} /> Ask about our team
                  </a>
                  <div className="modal-nav">
                    <button onClick={() => step(-1)} aria-label="Previous person"><ArrowLeft size={18} /></button>
                    <button onClick={() => step(1)} aria-label="Next person"><ArrowRight size={18} /></button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
