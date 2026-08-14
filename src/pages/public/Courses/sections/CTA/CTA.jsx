import { useTranslation } from "react-i18next";

import styles from "./CTA.module.css";

import Button from "../../../../../components/ui/Button/Button";

const CTA = () => {
  const { t } = useTranslation();

  return (
    <section className={styles.ctaSection}>
      <div className={styles.ctaGlow}></div>

      <div className={styles.ctaContainer}>
        <span className={styles.ctaBadge}>{t("courses.cta.badge")}</span>

        <h2 className={styles.ctaTitle}>
          {t("courses.cta.titleLine1")}
          <span> {t("courses.cta.titleLine2")}</span>
        </h2>

        <p className={styles.ctaDescription}>
          {t("courses.cta.description")}
        </p>

        <div className={styles.ctaButtons}>
          <a href="contact">
            <Button>{t("courses.cta.primaryButton")}</Button>
          </a>

          <Button variant="secondary">
            {t("courses.cta.secondaryButton")}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;