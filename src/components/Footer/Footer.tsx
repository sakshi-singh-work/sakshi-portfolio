import { profile } from "../../data/resume";
import styles from "./Footer.module.scss";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>
          © {year} {profile.name}. Built with React + Vite + CSS Modules.
        </p>
      </div>
    </footer>
  );
}
