import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import styles from "./Timeline.module.css";

const itemKeys = ["start", "method", "online"];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function Timeline() {
  const { t } = useTranslation();

  return (
    <section className={styles.timeline}>
      <h2>{t("about.timeline.title")}</h2>

      <motion.div
        className={styles.container}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {itemKeys.map((key) => (
          <motion.div className={styles.item} key={key} variants={itemVariants}>
            <div className={styles.year}>{t(`about.timeline.items.${key}.year`)}</div>

            <div>
              <h3>{t(`about.timeline.items.${key}.title`)}</h3>

              <p>{t(`about.timeline.items.${key}.text`)}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Timeline;