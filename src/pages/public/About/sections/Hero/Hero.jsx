import { useTranslation } from "react-i18next";
import styles from "./Hero.module.css";
import { motion } from "framer-motion";
import TeacherImage from "../../../../../assets/images/aboutTeacher.jpg";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className={styles.aboutHeroSection}>
      <div className={styles.aboutHeroGlowOne}></div>
      <div className={styles.aboutHeroGlowTwo}></div>

      <div className={styles.aboutHeroContainer}>
        <motion.div
          className={styles.aboutHeroContent}
          initial={{
            opacity: 0,
            x: 80,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          <div className={styles.aboutHeroBadge}>{t("about.hero.badge")}</div>

          <h1 className={styles.aboutHeroTitle}>
            {t("about.hero.titleLine1")}
            <span> {t("about.hero.titleLine2")}</span>
          </h1>

          <p className={styles.aboutHeroDescription}>
            {t("about.hero.description")}
          </p>
        </motion.div>

        <motion.div
          className={styles.aboutHeroImageWrapper}
          initial={{
            opacity: 0,
            x: -80,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
        >
          <div className={styles.aboutHeroImageCard}>
            <motion.img
              src={TeacherImage}
              alt="Teacher"
              className={styles.aboutHeroImage}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;