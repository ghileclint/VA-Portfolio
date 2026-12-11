import { samples } from "../../data/content.js";
import Section from "../../components/Section/Section.jsx";
import Reveal from "../../components/Reveal/Reveal.jsx";
import UploadCard from "../../components/UploadCard/UploadCard.jsx";
import styles from "./Work.module.css";

export default function Work() {
  return (
    <Section id="work">
      <h2 className={styles.title}>A glimpse of my work</h2>
      <p className={styles.lead}>
        Below are examples of mock projects, templates and task samples that
        demonstrate my skills, organization and attention to details.
      </p>
      <div className={styles.grid}>
        {samples.map((s, i) => (
          <Reveal key={s.title} delay={i * 80}>
            <UploadCard {...s} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
