import { profile, stats } from "../../data/content.js";
import Button from "../../components/Button/Button.jsx";
import Reveal from "../../components/Reveal/Reveal.jsx";
import Section from "../../components/Section/Section.jsx";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <Section id="top" className={styles.hero} alt>
      <span className={styles.tag}>{profile.role}</span>

      <div className={styles.grid}>
        <Reveal>
          <h1 className={styles.title}>
            Hello, I’m <span className={styles.accent}>{profile.name}</span>
          </h1>
          <p className={styles.text}>{profile.intro}</p>
          <div className={styles.cta}>
            <a className={styles.callBtn} href="#contact">Book a Call</a>
            <Button href="#work" variant="secondary">
              See my work
            </Button>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className={styles.card}>
            <h3>{profile.name}</h3>
            <p className={styles.sub}>
              Remote Virtual Assistant · Ready to support clients
            </p>
            <div className={styles.stats}>
              {stats.map((s) => (
                <div key={s.label} className={styles.stat}>
                  <b>{s.value}</b>
                  <small>{s.label}</small>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
