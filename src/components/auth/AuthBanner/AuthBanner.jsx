import styles from "./AuthBanner.module.css";

const AuthBanner = ({
  badge,
  title,
  subtitle,
  description,
  image,
}) => {
  return (
    <section className={styles.banner}>
      <div className={styles.glow}></div>

      <div className={styles.content}>
        <span className={styles.badge}>
          {badge}
        </span>

        <h1 className={styles.title}>
          {title}

          {subtitle && (
            <span>{subtitle}</span>
          )}
        </h1>

        <p className={styles.description}>
          {description}
        </p>

        <img
          src={image}
          alt={title}
          className={styles.image}
        />
      </div>
    </section>
  );
};

export default AuthBanner;