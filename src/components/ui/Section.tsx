import type { ReactNode } from "react";
import styles from "./Section.module.scss";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  as?: "section" | "div";
};

export function Section({
  id,
  children,
  className = "",
  as: Tag = "section",
}: SectionProps) {
  return (
    <Tag id={id} className={`${styles.section} ${className}`.trim()}>
      <div className={styles.inner}>{children}</div>
    </Tag>
  );
}
