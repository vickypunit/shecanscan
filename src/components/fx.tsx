"use client";
import Link from "next/link";
import { useRef } from "react";

/** Mouse-follow spotlight + subtle 3D tilt. Sets CSS vars used by .glow in globals.css */
function useGlow<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const onMove = (e: React.PointerEvent<T>) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.setProperty("--rx", `${((y / r.height) - 0.5) * -6}deg`);
    el.style.setProperty("--ry", `${((x / r.width) - 0.5) * 6}deg`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  return { ref, onPointerMove: onMove, onPointerLeave: onLeave };
}

export function GlowCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const g = useGlow<HTMLDivElement>();
  return (
    <div className={`glow ${className}`} {...g}>
      {children}
    </div>
  );
}

export function GlowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const g = useGlow<HTMLAnchorElement>();
  return (
    <Link href={href} className={`glow ${className}`} {...g}>
      {children}
    </Link>
  );
}
