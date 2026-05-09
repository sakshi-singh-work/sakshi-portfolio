import { projects } from "../../data/resume";
import { Section } from "../ui/Section";
import styles from "./Projects.module.scss";

export function Projects() {
  return (
    <Section id="projects">
      <h2 className={styles.heading}>Projects</h2>
      <p className={styles.sub}>
        A mix of production work and cross-cutting patterns I apply on the job.
      </p>
      <div className={styles.grid}>
        {projects.map((p) => (
          <article key={p.title} className={styles.card}>
            <h3 className={styles.title}>{p.title}</h3>
            <p className={styles.desc}>{p.description}</p>
            <ul className={styles.highlights}>
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className={styles.tags}>
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
