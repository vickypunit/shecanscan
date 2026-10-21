import Image from "next/image";
import { HeartPulse, Sparkles } from "lucide-react";
import { team } from "@/data/team";

/** Arch collage. `variant` rotates team photos unless decorative images are supplied. */
export function HeroVisual({
  variant = 0,
  badgeTop = "Care, with clarity",
  badgeBottom = "Your health. Your pace.",
  compact = false,
  images,
}: {
  variant?: number;
  badgeTop?: string;
  badgeBottom?: string;
  compact?: boolean;
  images?: { centre: string; right: string; left: string };
}) {
  const n = team.length;
  const centre = team[(1 + variant) % n];
  const right = team[(2 + variant) % n];
  const left = team[(0 + variant) % n];
  const arches = images
    ? [
        { src: images.centre, alt: undefined, c: "arch-1" },
        { src: images.right, alt: undefined, c: "arch-2" },
        { src: images.left, alt: undefined, c: "arch-3" },
      ]
    : [
        { src: centre.image, alt: `Photo of ${centre.name}`, c: "arch-1" },
        { src: right.image, alt: `Photo of ${right.name}`, c: "arch-2" },
        { src: left.image, alt: `Photo of ${left.name}`, c: "arch-3" },
      ];

  return (
    <div
      className={compact ? "hero-visual hero-visual-compact" : "hero-visual"}
      aria-label={images ? "Preventive healthcare illustrations" : "Our team"}
    >
      {arches.map(({ src, alt, c }, index) => (
        <div className={`hero-arch ${c}${images ? " hero-arch-illustration" : ""}`} key={c}>
          <Image
            src={src}
            alt={images ? "" : alt!}
            aria-hidden={images ? true : undefined}
            width={800}
            height={1000}
            unoptimized
            loading="eager"
            fetchPriority={index === 0 ? "high" : undefined}
          />
        </div>
      ))}
      <span className="float-badge badge-top">
        <HeartPulse size={16} /> {badgeTop}
      </span>
      <span className="float-badge badge-bottom">
        <Sparkles size={16} /> {badgeBottom}
      </span>
      <span className="art-leaf leaf-a">✳</span>
      <span className="art-leaf leaf-b">✿</span>
      <span className="art-leaf leaf-c">✦</span>
    </div>
  );
}
