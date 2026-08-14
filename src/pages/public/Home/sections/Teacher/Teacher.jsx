import { useTranslation } from "react-i18next";
import styles from "./Teacher.module.css";

import Button from "../../../../../components/ui/Button/Button";
import { FiUsers, FiAward, FiBookOpen } from "react-icons/fi";

const Teacher = () => {
  const { t } = useTranslation();

  return (
    <section className={styles.teacherSection}>
      <div className={styles.teacherContainer}>
        <div className={styles.teacherImageWrapper}>
          <div className={styles.teacherFloatingCardOne}>
            <FiUsers />
            <div>
              <strong>+500</strong>
              <span>{t("home.teacher.activeStudents")}</span>
            </div>
          </div>

          <div className={styles.teacherImageCard}>
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200"
              alt="Teacher"
              className={styles.teacherImage}
            />
          </div>

          <div className={styles.teacherFloatingCardTwo}>
            <FiAward />
            <div>
              <strong>{t("home.teacher.yearsExperience")}</strong>
              <span>{t("home.teacher.yearsExperienceLabel")}</span>
            </div>
          </div>
        </div>

        <div className={styles.teacherContent}>
          <span className={styles.teacherBadge}>{t("home.teacher.badge")}</span>

          <h2 className={styles.teacherTitle}>
            {t("home.teacher.titleLine1")}
            <span>{t("home.teacher.titleLine2")}</span>
          </h2>

          <p className={styles.teacherDescription}>{t("home.teacher.description")}</p>

          <div className={styles.teacherStats}>
            <div className={styles.teacherStatBox}>
              <FiUsers />
              <div>
                <strong>500+</strong>
                <span>{t("home.teacher.studentsStat")}</span>
              </div>
            </div>

            <div className={styles.teacherStatBox}>
              <FiBookOpen />
              <div>
                <strong>120+</strong>
                <span>{t("home.teacher.sessionsStat")}</span>
              </div>
            </div>
          </div>

          <div className={styles.teacherButtons}>
            <Button>{t("home.teacher.coursesButton")}</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Teacher;