import { careerStartedAt, profile } from "../../data/resume";
import { useExperienceDuration } from "../../context/ExperienceDurationContext";
import { Section } from "../ui/Section";
import styles from "./Hero.module.scss";

export function Hero() {
  const exp = useExperienceDuration();
  const summaryText = profile.summaryTemplate
  .replace("{totalExp}", exp.yearsDecimal)
  .replace("{reactExp}", exp.reactYearsDecimal);

  return (
    <Section as="div" className={styles.wrap}>
      <div id="top" className={styles.grid}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            {profile.title} · {profile.tagline}
          </p>
          <h1 className={styles.title}>
            Hi, I’m <span className={styles.name}>{profile.name.split(" ")[0]}</span>.
            <br />
            I craft thoughtful Frontend interfaces for real users.
          </h1>
          <p className={styles.lead}>{summaryText}</p>
          <div className={styles.actions}>
            <a className={styles.btnPrimary} href="#projects">
              View projects
            </a>
            <a className={styles.btnGhost} href="#contact">
              Contact
            </a>
          </div>
          <dl className={styles.meta}>
            <div>
              <dt>Location</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Experience</dt>
              <dd title={`Since ${careerStartedAt}`}>
                {exp.yearsDecimal} years
              </dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>UI performance · reliability · FinTech</dd>
            </div>
          </dl>
        </div>
        <aside className={styles.panel} aria-label="Highlights">
          <div className={styles.card}>
            <span className={styles.cardLabel}>Currently</span>
            <p className={styles.cardTitle}>QuickBooks Online</p>
            <p className={styles.cardText}>
              Production quality, matching & categorization workflows, and
              observability-led debugging.
            </p>
          </div>
          <div className={styles.cardMuted}>
            <p className={styles.quote}>
              “Clean components, measurable UX, and calm error states.”
            </p>
          </div>
        </aside>
      </div>
    </Section>
  );
}
