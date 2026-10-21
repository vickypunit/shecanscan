"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

type Item = { name: string; price: string; note: string };

export function PackageCarousel({ items }: { items: Item[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const go = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.children[i] as HTMLElement | undefined;
    if (!card) return;

    const trackLeft = el.getBoundingClientRect().left;
    const cardLeft = card.getBoundingClientRect().left;
    el.scrollTo({
      left: el.scrollLeft + cardLeft - trackLeft - el.clientLeft,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const trackLeft = el.getBoundingClientRect().left + el.clientLeft;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      Array.from(el.children).forEach((child, childIndex) => {
        const distance = Math.abs((child as HTMLElement).getBoundingClientRect().left - trackLeft);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = childIndex;
        }
      });

      setIndex(closestIndex);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [items.length]);

  return (
    <div className="carousel">
      <div className="carousel-controls">
        <button aria-label="Previous option" onClick={() => go(Math.max(0, index - 1))} disabled={index === 0}>
          <ArrowLeft size={18} />
        </button>
        <button
          aria-label="Next option"
          onClick={() => go(Math.min(items.length - 1, index + 1))}
          disabled={index === items.length - 1}
        >
          <ArrowRight size={18} />
        </button>
      </div>
      <div className="carousel-track" ref={track} tabIndex={0} aria-label="Screening packages">
        {items.map((p, i) => (
          <article className={`slide-card ${i === 1 ? "slide-featured" : ""}`} key={p.name}>
            <span className="card-kicker">{String(i + 1).padStart(2, "0")} / PACKAGE</span>
            <h3>{p.name}</h3>
            <p className={p.price.startsWith("₹") ? "price" : "price price-text"}>{p.price}</p>
            <p className="slide-note">{p.note}</p>
            <Link href="/contact/" className="card-link">
              Ask for details <ArrowUpRight size={16} />
            </Link>
          </article>
        ))}
      </div>
      <div className="carousel-dots" aria-label="Choose a package">
        {items.map((p, i) => (
          <button
            key={p.name}
            className={i === index ? "dot dot-on" : "dot"}
            onClick={() => go(i)}
            aria-label={`Show ${p.name} package`}
            aria-current={i === index ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}
