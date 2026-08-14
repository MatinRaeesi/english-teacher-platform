import styles from "./EmptyState.module.css";

export function EmptyState({ title, description, icon = "📭" }) {
  return (
    <div className={styles.emptyState}>
      <div className={styles.icon}>{icon}</div>
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}

export default EmptyState;