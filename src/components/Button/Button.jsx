import styles from "./Button.module.css";

export default function Button({ href, variant, children, ...rest }) {
  return (
    <a
      href={href}
      target="_blank"
      className={`${styles.btn} ${styles[variant]}`}
      {...rest}
    >
      {children}
    </a>
  );
}
