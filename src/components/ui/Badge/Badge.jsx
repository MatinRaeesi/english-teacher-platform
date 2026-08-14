import styles from "./Badge.module.css";

const variants = {
  primary: styles.primary,
  purple: styles.purple,
  gray: styles.gray,
  success: styles.success,
  danger: styles.danger,
};

export function Badge({ children, variant = "gray" }) {
  return (
    <span className={`${styles.badge} ${variants[variant] || variants.gray}`}>
      {children}
    </span>
  );
}

export default Badge;