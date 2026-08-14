import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { FiUsers, FiAward, FiBookOpen, FiSmile } from "react-icons/fi";
import styles from "./Stats.module.css";

const statsMeta = [
  { key: "students", icon: <FiUsers />, color: "primary", prefix: "+", value: 500, suffix: "" },
  { key: "experience", icon: <FiAward />, color: "purple", prefix: "+", value: 8, suffix: "" },
  { key: "courses", icon: <FiBookOpen />, color: "success", prefix: "+", value: 20, suffix: "" },
  { key: "satisfaction", icon: <FiSmile />, color: "danger", prefix: "", value: 95, suffix: "%" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function CountUpNumber({ target, prefix, suffix, isInView }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => `${prefix}${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(count, target, {
      duration: 1.4,
      ease: "easeOut",
    });
    return controls.stop;
  }, [isInView, target, count]);

  return <motion.h3>{rounded}</motion.h3>;
}

function Stats() {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <motion.section
      ref={sectionRef}
      className={styles.stats}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {statsMeta.map((item) => (
        <motion.div
          className={styles.card}
          key={item.key}
          variants={cardVariants}
          whileHover={{ y: -10, scale: 1.03 }}
        >
          <motion.div
            className={`${styles.icon} ${styles[item.color]}`}
            whileHover={{ rotate: 8, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {item.icon}
          </motion.div>

          <CountUpNumber
            target={item.value}
            prefix={item.prefix}
            suffix={item.suffix}
            isInView={isInView}
          />

          <p>{t(`about.stats.items.${item.key}.title`)}</p>
        </motion.div>
      ))}
    </motion.section>
  );
}

export default Stats;