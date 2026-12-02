"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ClipboardList, Clock, Globe, PhoneCall, Users } from "lucide-react";

const icons = [Globe, ClipboardList, Users, PhoneCall, Clock];
const images = [
  "/how%20it%20works/Pastel%20Healthcare%20Messaging%20on%20Smartphone.webp",
  "/how%20it%20works/Discuss%20Screening%20Options%20with%20a%20Doctor.webp",
  "/how%20it%20works/Receive%20Clear%20Information.webp",
  "/how%20it%20works/Plan%20a%20Visit%20When%20the%20Center%20Opens.webp",
  "/how%20it%20works/Warm%20Welcome%20at%20the%20Pastel%20Clinic%20Reception.webp",
];

export function StepsScroller({ title, steps }: { title: string; steps: string[] }) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [progress, setProgress] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft > max - 4 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".steps-card");
    const step = card ? card.offsetWidth + 22 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { down: true, x: e.clientX, left: track.current.scrollLeft, moved: false };
    track.current.classList.add("is-dragging");
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.down || !track.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 3) d.moved = true;
    track.current.scrollLeft = d.left - dx;
  };
  const onUp = () => {
    drag.current.down = false;
    track.current?.classList.remove("is-dragging");
  };

  return (
    <>
      <div className="steps-bar">
        <h2>{title}</h2>
        <div className="steps-ctrl">
          <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous step">
            <ArrowLeft size={20} />
          </button>
          <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="Next step">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
      <div
        className="steps-track"
        ref={track}
        onScroll={update}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        tabIndex={0}
        aria-label={title}
      >
        {steps.map((text, i) => {
          const Icon = icons[i % icons.length];
          return (
            <article className="how-card steps-card" key={text}>
              <div className="how-photo">
                <div className="how-photo-main">
                  <Image src={images[i % images.length]} alt="" fill sizes="(max-width: 700px) 82vw, 380px" unoptimized draggable={false} />
                </div>
                <span className="how-num">{`0${i + 1}`}</span>
              </div>
              <div className="how-card-body">
                <span className="how-icon"><Icon size={21} /></span>
                <div>
                  <span className="how-step-label">STEP 0{i + 1}</span>
                  <p>{text}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="steps-progress" aria-hidden="true">
        <span style={{ width: `${Math.max(12, progress * 100)}%` }} />
      </div>
    </>
  );
}
