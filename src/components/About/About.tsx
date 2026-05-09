import { profile, skills } from "../../data/resume";
import { useExperienceDuration } from "../../context/ExperienceDurationContext";
import { formatYearsMonthsSpaced } from "../../lib/careerDuration";
import { Section } from "../ui/Section";
import styles from "./About.module.scss";

export function About() {
  const exp = useExperienceDuration();
  const summaryText = `${profile.summaryHead}${formatYearsMonthsSpaced(exp)}${profile.summaryTail}`;

  return (
    <Section id="about">
      <h2 className={styles.heading}>About</h2>
      <p className={styles.intro}>{summaryText}</p>
      <div className={styles.chips} role="list">
        {skills.map((skill) => (
          <span key={skill} className={styles.chip} role="listitem">
            {skill}
          </span>
        ))}
      </div>
    </Section>
  );
}
