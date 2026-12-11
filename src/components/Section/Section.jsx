import styles from "./Section.module.css";

export default function Section({ id, alt = false, tight = false, children }) {
  return (
    <section
      id={id}
      className={`${styles.section} ${alt ? styles.alt : ""} ${tight ? styles.tight : ""}`}
    >
      <div className={styles.wrap}>{children}</div>
    </section>
  );
}
