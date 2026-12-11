import { profile } from "../../data/content";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      © {new Date().getFullYear()} {profile.name} <br /> {profile.role}
    </footer>
  );
}
