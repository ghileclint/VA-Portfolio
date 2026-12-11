import Reveal from "../Reveal/Reveal";
import styles from "./SectionHead.module.css";

export default function SectionHead({ tag, title, text }) {
  return (
    <Reveal>
      <span className={styles.tag}>{tag}</span>
      <h2 className={styles.title}>{title}</h2>
      {text && <p className={styles.lead}>{text}</p>}
    </Reveal>
  );
}
