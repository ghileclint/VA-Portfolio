import { contact } from "../../data/content.js";
import Section from "../../components/Section/Section.jsx";
import Button from "../../components/Button/Button.jsx";
import styles from "./Contact.module.css";

import { FaWhatsapp } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { BsMailbox } from "react-icons/bs";

export default function Contact() {
  return (
    <Section id="contact" tight>
      <div className={styles.box}>
        <h2>Ready to work together?</h2>
        <p>
          If you’re looking for a proactive Virtual Assistant who can reduce
          your workload and keep things organized, I’m ready to help.
        </p>
        <div className={styles.cta}>
          <Button href={`mailto:${contact.email}`} variant="white">
            Send a message
          </Button>
        </div>
        <div className={styles.details}>
          <Button href={`mailto:${contact.email}`} variant="primary">
            <BsMailbox /> {contact.email}
          </Button>
          <Button
            href="https://www.linkedin.com/in/clinton-michael-858b2b3b5/"
            variant="primary"
          >
            <FaLinkedin />
            {contact.linkedin}
          </Button>
          <Button variant="primary">
            <FaWhatsapp /> {contact.whatsapp}
          </Button>
        </div>
      </div>
    </Section>
  );
}
