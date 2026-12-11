import Section from "../../components/Section/Section.jsx";
import Reveal from "../../components/Reveal/Reveal.jsx";
import UploadCard from "../../components/UploadCard/UploadCard.jsx";
import styles from "./Certifications.module.css";

import cert1 from "../../assets/images/cert1.png";
import cert2 from "../../assets/images/techcrush.jpg";

import { RiCertificate2Fill } from "react-icons/ri";
import { MdComputer } from "react-icons/md";

const certificates = [
  {
    icon: <RiCertificate2Fill />,
    title: "Virtual Assistant Certification",
    image: cert1,
  },
  { icon: <MdComputer />, title: "Tech Certifications", image: cert2 },
];

export default function Certifications() {
  return (
    <Section id="certs">
      <h2 className={styles.title}>
        Certifications & Professional development
      </h2>
      <p className={styles.lead}>
        I continously improve my skills through training and hands-on practice
        to deliver high-quality support.
      </p>
      <div className={styles.grid}>
        {certificates.map((c, i) => (
          <Reveal key={c.title} delay={i * 70}>
            <UploadCard icon={c.icon} title={c.title} image={c.image} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
