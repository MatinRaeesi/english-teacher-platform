import { useTranslation } from "react-i18next";
import styles from "./Hero.module.css";

import Button from "../../../../../components/ui/Button/Button";

import TeacherImage from "../../../../../assets/images/teacherImage.jpg";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className={styles.heroSection}>
      <div className={styles.heroGlowOne}></div>
      <div className={styles.heroGlowTwo}></div>

      <div className={styles.heroContainer}>
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}>{t("home.hero.badge")}</span>

          <h1 className={styles.heroTitle}>
            {t("home.hero.titleLine1")}
            <br />
            <span>{t("home.hero.titleLine2")}</span>
          </h1>

          <p className={styles.heroDescription}>{t("home.hero.description")}</p>

          <div className={styles.heroButtons}>
            <Button>{t("home.hero.startButton")}</Button>
            <Button variant="secondary">{t("home.hero.coursesButton")}</Button>
          </div>
        </div>

        <div className={styles.heroImageWrapper}>
          <div className={styles.heroImageCard}>
            <img
              src={TeacherImage}
              alt="Teacher"
              className={styles.heroImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;