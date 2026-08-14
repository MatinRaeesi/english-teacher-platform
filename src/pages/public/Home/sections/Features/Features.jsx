import { useTranslation } from "react-i18next";
import styles from "./Features.module.css";

import {
  FiMessageCircle,
  FiUploadCloud,
  FiBook,
  FiTrendingUp,
} from "react-icons/fi";

const Features = () => {
  const { t } = useTranslation();

  const items = [
    { key: "chat", icon: <FiMessageCircle /> },
    { key: "upload", icon: <FiUploadCloud /> },
    { key: "resources", icon: <FiBook /> },
    { key: "progress", icon: <FiTrendingUp /> },
  ];

  return (
    <section className={styles.featuresSection}>
      <div className={styles.featuresContainer}>
        <div className={styles.featuresHeader}>
          <span className={styles.featuresBadge}>{t("home.features.badge")}</span>

          <h2 className={styles.featuresTitle}>
            {t("home.features.titleLine1")}
            <span>{t("home.features.titleLine2")}</span>
          </h2>
        </div>

        <div className={styles.featuresGrid}>
          {items.map((item) => (
            <div className={styles.featureCard} key={item.key}>
              <div className={styles.featureIcon}>{item.icon}</div>

              <h3 className={styles.featureTitle}>
                {t(`home.features.items.${item.key}.title`)}
              </h3>

              <p className={styles.featureDescription}>
                {t(`home.features.items.${item.key}.description`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;