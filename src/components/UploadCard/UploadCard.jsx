import styles from "./UploadCard.module.css";

export default function UploadCard({ icon, title, image }) {
  return (
    <article className={styles.card}>
      <div className={styles.icon}>
        {icon} <h3>{title}</h3>
      </div>

      <div className={styles.imageContainer}>
        <img src={image} alt="certificate" />
      </div>
    </article>
  );
}
