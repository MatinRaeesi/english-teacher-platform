import styles from "./SectionHeader.module.css";

const SectionHeader = ({ badge, title, highlight, description }) => {
  return (
    <div className={styles.sectionHeader}>
      {badge && (
        <span className={styles.sectionBadge}>
          {badge}
        </span>
      )}

      <h2 className={styles.sectionTitle}>
        {title}
        {highlight && <span>{highlight}</span>}
      </h2>

      {description && (
        <p className={styles.sectionDescription}>
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;