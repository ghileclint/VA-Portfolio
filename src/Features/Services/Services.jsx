import Section from "../../components/Section/Section.jsx";
import SectionHead from "../../components/SectionHead/SectionHead.jsx";
import Reveal from "../../components/Reveal/Reveal.jsx";
import styles from "./Services.module.css";

import { FaRegCalendarAlt } from "react-icons/fa";
import { IoCheckmarkCircleSharp } from "react-icons/io5";
import { MdSocialDistance } from "react-icons/md";
import { AiFillMessage } from "react-icons/ai";
import { LuFileSpreadsheet } from "react-icons/lu";

const services = [
  {
    icon: <FaRegCalendarAlt />,
    title: "Calendar & inbox management",
    text: "Meetings booked, emails sorted, nothing slipping through the cracks.",
  },
  {
    icon: <IoCheckmarkCircleSharp />,
    title: "Project coordination",
    text: "Tasks tracked, deadlines watched and teams kept in sync.",
  },
  {
    icon: <MdSocialDistance />,
    title: "Social Media Management",
    text: "Flights, stays and clear day-by-day itineraries.",
  },
  {
    icon: <AiFillMessage />,
    title: "Client follow-up",
    text: "Friendly, timely communication that keeps clients happy.",
  },
  {
    icon: <LuFileSpreadsheet />,
    title: "Spreadsheets & reporting",
    text: "Clean data, tidy trackers and reports you can read at a glance.",
  },
];

export default function Services() {
  return (
    <Section id="services">
      <h2 className={styles.title}>How I can help you</h2>
      <p className={styles.lead}>
        Practical, reliable support so you can spend your time where it matters
        most.
      </p>
      <div className={styles.grid}>
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 70}>
            <article className={styles.card}>
              <div className={styles.icon}>{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
