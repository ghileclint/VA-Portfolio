import { strengths } from "../../data/content.js";
import Section from "../../components/Section/Section.jsx";
import SectionHead from "../../components/SectionHead/SectionHead.jsx";
import Reveal from "../../components/Reveal/Reveal.jsx";
import styles from "./WhyMe.module.css";

export default function WhyMe() {
  return (
    <Section id="why" alt>
      <h2 className={styles.title}>Why choose me</h2>
      <div className={styles.list}>
        {strengths.map((s, i) => (
          <Reveal key={s} delay={i * 60}>
            <div className={styles.item}>
              <span className={styles.check} aria-hidden="true">
                ✓
              </span>
              <span>{s}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
