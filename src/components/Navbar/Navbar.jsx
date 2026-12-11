import { useState } from "react";
import { nav, profile } from "../../data/content.js";
import Button from "../Button/Button.jsx";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className={styles.bar}>
      <div className={styles.inner}>
        <a href="#top" className={styles.logo} onClick={close}>
          {profile.name}
        </a>

        <button
          className={styles.burger}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>

        <nav className={`${styles.links} ${open ? styles.open : ""}`}>
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={close}>
              {n.label}
            </a>
          ))}
          <a className={styles.callBtn} href="#contact" onClick={close}>
            Hire me
          </a>
        </nav>
      </div>
    </header>
  );
}
