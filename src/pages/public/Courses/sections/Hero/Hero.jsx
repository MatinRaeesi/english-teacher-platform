import { useTranslation } from "react-i18next";
import styles from "./Hero.module.css";

import Button from "../../../../../components/ui/Button/Button";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className={styles.coursesHeroSection}>
      <div className={styles.coursesHeroGlowOne}></div>
      <div className={styles.coursesHeroGlowTwo}></div>

      <div className={styles.coursesHeroContainer}>
        <div className={styles.coursesHeroContent}>
          <span className={styles.coursesHeroBadge}>
            {t("courses.hero.badge")}
          </span>

          <h1 className={styles.coursesHeroTitle}>
            {t("courses.hero.titleLine1")}
            <span> {t("courses.hero.titleLine2")}</span>
          </h1>

          <p className={styles.coursesHeroDescription}>
            {t("courses.hero.description")}
          </p>

            <div className={styles.coursesHeroButtons}>
          <a href="/contact">
              <Button>{t("courses.hero.primaryButton")}</Button>
              </a>

              <Button variant="secondary">
                {t("courses.hero.secondaryButton")}
              </Button>
            </div>
        </div>

        <div className={styles.coursesHeroImageWrapper}>
          <div className={styles.coursesHeroImageCard}>
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200"
              alt="Courses"
              className={styles.coursesHeroImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
