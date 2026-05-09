import { education } from "../../data/resume";
import { Section } from "../ui/Section";
import styles from "./Education.module.scss";

export function Education() {
  return (
    <Section id="education">
      <h2 className={styles.heading}>Education</h2>
      <ul className={styles.list}>
        {education.map((e) => (
          <li key={e.degree + e.year} className={styles.item}>
            <div>
              <p className={styles.degree}>{e.degree}</p>
              <p className={styles.school}>{e.school}</p>
            </div>
            <div className={styles.right}>
              <span className={styles.year}>{e.year}</span>
              <span className={styles.detail}>{e.detail}</span>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
