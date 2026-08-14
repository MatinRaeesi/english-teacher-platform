import { useTranslation } from "react-i18next";
import styles from "./CTA.module.css";

import Button from "../../../../../components/ui/Button/Button";

const CTA = () => {
  const { t } = useTranslation();

  return (
    <section className={styles.ctaSection}>
      <div className={styles.ctaGlow}></div>

      <div className={styles.ctaContainer}>
        <span className={styles.ctaBadge}>{t("home.cta.badge")}</span>

        <h2 className={styles.ctaTitle}>
          {t("home.cta.titleLine1")}
          <span> {t("home.cta.titleLine2")}</span>
        </h2>

        <p className={styles.ctaDescription}>{t("home.cta.description")}</p>

        <div className={styles.ctaButtons}>
          <Button>{t("home.cta.primaryButton")}</Button>
          <Button variant="secondary">{t("home.cta.secondaryButton")}</Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;