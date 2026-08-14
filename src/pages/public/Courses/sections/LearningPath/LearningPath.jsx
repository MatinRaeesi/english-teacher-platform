import { useTranslation } from "react-i18next";

import styles from "./LearningPath.module.css";

import SectionHeader from "../../../../../components/ui/SectionHeader/SectionHeader";

const steps = [
  { id: 1, key: "step1" },
  { id: 2, key: "step2" },
  { id: 3, key: "step3" },
  { id: 4, key: "step4" },
  { id: 5, key: "step5" },
];

const LearningPath = () => {
  const { t } = useTranslation();

  return (
    <section className={styles.learningPathSection}>
      <div className={styles.learningPathContainer}>
        <SectionHeader
          badge={t("courses.learningPath.badge")}
          title={t("courses.learningPath.title")}
          highlight={t("courses.learningPath.highlight")}
          description={t("courses.learningPath.description")}
        />

        <div className={styles.timeline}>
          {steps.map((step) => (
            <div key={step.id} className={styles.timelineItem}>
              <div className={styles.timelineNumber}>{step.id}</div>

              <div className={styles.timelineContent}>
                <h3>{t(`courses.learningPath.steps.${step.key}.title`)}</h3>
                <p>{t(`courses.learningPath.steps.${step.key}.description`)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningPath;