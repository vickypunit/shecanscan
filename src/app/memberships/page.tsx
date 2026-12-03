import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Crown, Gem, Medal } from "lucide-react";
import { pageMetadata } from "@/data/page-metadata";
import { memberships } from "@/data/memberships";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import styles from "./memberships.module.css";

// Content of this page (from SheCanScan_final.pdf)
const membershipsHead = {
  kicker: "CURATED CARE PACKAGES & MEMBERSHIPS",
  title: "Year-Round Protection",
  text: "Annual Wellness Memberships are also available for year-round priority care:",
};

const page = {
  slug: "memberships",
  kicker: membershipsHead.kicker,
  title: membershipsHead.title,
  intro: membershipsHead.text,
  hero: "tiers" as const,
  tone: "violet" as const,
};

const icons = { silver: Medal, gold: Crown, platinum: Gem } as const;

export const metadata: Metadata = pageMetadata(page);

export default function Page() {
  return (
    <main id="main">
      <PageHero page={page} />
      <section className={styles.wrap}>
        <div className={styles.grid}>
          {memberships.map((item, i) => {
            const Icon = icons[item.id as keyof typeof icons] ?? Medal;
            const featured = item.id === "gold";
            return (
              <Reveal key={item.id} delay={i * 0.1} className={styles.cell}>
                <article className={`${styles.card} ${styles[item.id] ?? ""} ${featured ? styles.featured : ""}`}>
                  <span className={styles.disc}>
                    <Icon size={30} strokeWidth={1.5} />
                  </span>
                  <h2 className={styles.name}>{item.name}</h2>
                  <span className={styles.term}>{item.term}</span>
                  <p className={styles.price}>
                    <span>₹</span>
                    {item.price.replace("₹", "")}
                  </p>
                  {item.extra && <p className={styles.extra}>{item.extra}</p>}
                  <Link href={item.href} className={styles.cta}>
                    Ask for details <ArrowUpRight size={17} />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </main>
  );
}
