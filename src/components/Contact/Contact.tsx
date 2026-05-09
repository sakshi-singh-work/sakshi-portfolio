import { profile } from "../../data/resume";
import { Section } from "../ui/Section";
import styles from "./Contact.module.scss";

export function Contact() {
  return (
    <Section id="contact">
      <div className={styles.card}>
        <h2 className={styles.heading}>Contact</h2>
        <p className={styles.text}>
          Open to roles that value strong React craftsmanship, thoughtful UX, and
          measurable product outcomes.
        </p>
        <div className={styles.links}>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
          <a href={profile.linkedIn} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          {profile.github ? (
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
