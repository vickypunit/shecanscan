import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/data/page-metadata";
import { memberships, membershipNote } from "@/data/memberships";
import styles from "./memberships.module.css";

const page = {
  slug: "memberships",
  title: "A longer-term approach to preventive health.",
  intro: membershipNote,
  hero: "tiers" as const,
  tone: "violet" as const,
};

export const metadata: Metadata = pageMetadata(page);

export default function Page() {
  return (
    <main className={styles.container}>
      {/* Header Section */}
      <div className={styles.header}>
        <h1 className={styles.title}>{page.title}</h1>
        <p className={styles.intro}>{page.intro}</p>

        <div className={styles.ctaRow}>
          <Link href="/contact" className={styles.primaryBtn}>
            Talk to us <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

      {/* Tier Badges */}
      <div className={styles.tierPillsWrapper}>
        {memberships.map((item) => (
          <div key={item.name} className={styles.tierPill}>
            <div className={`${styles.tierIconCircle} ${styles[item.name.toLowerCase()]}`}>
              {item.name === "Silver" && "🛡️"}
              {item.name === "Gold" && "👑"}
              {item.name === "Platinum" && "💎"}
            </div>
            <span className="font-semibold text-sm text-slate-800">{item.name}</span>
            <span className="text-xs text-slate-400">
              {item.name === "Silver" ? "6 months" : "12 months"}
            </span>
          </div>
        ))}
      </div>

      {/* Sub-disclaimer Note */}
      <p className={styles.disclaimerNote}>
        Membership benefits, eligibility, terms and prices are unverified planning information and require approval before public launch.
      </p>

      {/* Cards Grid */}
      <div className={styles.grid}>
        {memberships.map((item) => {
          const isGold = item.name.toLowerCase() === "gold";
          return (
            <div
              key={item.name}
              className={`${styles.card} ${isGold ? styles.featuredCard : ""}`}
            >
              {isGold && <div className={styles.popularBadge}>Most Popular</div>}

              <div className={styles.cardHeader}>
                <span className={styles.cardTag}>
                  {item.name === "Silver" && "#1 / PLANNED OPTION"}
                  {item.name === "Gold" && "#2 / PLANNED OPTION"}
                  {item.name === "Platinum" && "#3 / PLANNED OPTION"}
                </span>

                <div className={styles.planTitleRow}>
                  <h3 className={styles.planName}>{item.name}</h3>
                  <span className={styles.planTerm}>
                    · {item.name === "Silver" ? "6 months" : "12 months"}
                  </span>
                </div>

                <div className={styles.priceRow}>
                  <span className={styles.currency}>₹</span>
                  <span className={styles.priceNumber}>
                    {item.name === "Silver" && "9,999"}
                    {item.name === "Gold" && "24,999"}
                    {item.name === "Platinum" && "49,999"}
                  </span>
                </div>
              </div>

              {/* Features List */}
              <div className={styles.featuresWrapper}>
                <p className={styles.featuresHeading}>What&apos;s included (planned):</p>
                <ul className={styles.featureList}>
                  {item.features?.slice(0, 5).map((feature: string, idx: number) => (
                    <li key={idx} className={styles.featureItem}>
                      <span className={styles.checkIcon}>✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer CTA */}
              <div className={styles.cardFooter}>
                <Link href={item.href || "/contact"} className={styles.cardActionLink}>
                  <span>Ask for details</span>
                  <span aria-hidden="true" className={styles.arrowIcon}>↗</span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}