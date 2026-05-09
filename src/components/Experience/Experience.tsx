import { experience } from "../../data/resume";
import { Section } from "../ui/Section";
import styles from "./Experience.module.scss";

export function Experience() {
  return (
    <Section id="experience">
      <h2 className={styles.heading}>Experience</h2>
      <div className={styles.list}>
        {experience.map((job) => (
          <article key={job.company + job.period} className={styles.card}>
            <header className={styles.cardHead}>
              <div>
                <h3 className={styles.role}>{job.role}</h3>
                <p className={styles.company}>
                  {job.company} · {job.location}
                </p>
              </div>
              <p className={styles.period}>{job.period}</p>
            </header>
            {job.project ? (
              <p className={styles.project}>
                <span className={styles.projectLabel}>Project</span>{" "}
                {job.project}
              </p>
            ) : null}
            <ul className={styles.bullets}>
              {job.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
