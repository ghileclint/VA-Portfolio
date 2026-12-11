import { tools } from "../../data/content.js";
import Section from "../../components/Section/Section.jsx";
import SectionHead from "../../components/SectionHead/SectionHead.jsx";
import Reveal from "../../components/Reveal/Reveal.jsx";
import styles from "./Tools.module.css";

export default function Tools() {
  return (
    <Section id="tools" alt>
      <h2 className={styles.heading}>Tools I use daily</h2>
      <div className={styles.grid}>
        {tools.map((t, i) => (
          <Reveal key={t.name} delay={i * 70}>
            <article className={styles.card}>
              <div
                className={styles.badge}
                style={{
                  background: t.color,
                  fontSize: t.badge.length > 2 ? "0.95rem" : "1.4rem",
                }}
              >
                {t.badge}
              </div>
              <div>
                <h3>{t.name}</h3>
                <p>{t.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
