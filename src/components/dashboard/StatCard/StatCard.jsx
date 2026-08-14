import styles from "./StatCard.module.css";

const StatCard = ({ title, value, icon, color = "primary" }) => {
  return (
    <div className={styles.card}>
      <div className={`${styles.icon} ${styles[color]}`}>{icon}</div>

      <div className={styles.content}>
        <p>{title}</p>
        <h3>{value}</h3>
      </div>
    </div>
  );
};

export default StatCard;