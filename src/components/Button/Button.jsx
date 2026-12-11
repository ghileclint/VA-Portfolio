import styles from "./Button.module.css";

export default function Button({ href, variant, children, ...rest }) {
  return (
    <a href={href} className={`${styles.btn} ${styles[variant]}`} {...rest}>
      {children}
    </a>
  );
}
