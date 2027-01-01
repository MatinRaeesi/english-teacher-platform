import { useState } from "react";
import styles from "./TeacherCourseCard.module.css";
import { FiUsers, FiBookOpen, FiCalendar, FiInfo } from "react-icons/fi";

const BACKEND_URL = import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000";

const levelColors = {
  Teens: "green",
  Kids: "orange",
  Free_discussion: "primary",
  Advanced: "orange",
  Upper_intermediate: "orange",
  Intermediate: "primary",
  Pre_intermediate: "green",
  Elementary: "orange",
  Starter: "green",
};

const TeacherCourseCard = ({ title, level, image, description, studentsCount, lessonsCount, schedule, status }) => {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className={styles.card} onClick={() => setShowInfo((v) => !v)}>
      <div className={styles.imageWrapper}>
        {image ? (
          <img src={`${BACKEND_URL}${image}`} alt={title} className={styles.image} />
        ) : (
          <div className={styles.imagePlaceholder}>
            <FiBookOpen />
          </div>
        )}

        <span className={`${styles.levelBadge} ${styles[levelColors[level] || "primary"]}`}>
          {level}
        </span>

        <span className={`${styles.statusBadge} ${status === "active" ? styles.active : styles.draft}`}>
          {status === "active" ? "فعال" : "پیش‌نویس"}
        </span>
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>

        <div className={styles.meta}>
          <span>
            <FiUsers />
            {studentsCount} دانشجو
          </span>
          <span>
            <FiBookOpen />
            {lessonsCount} جلسه
          </span>
        </div>

        {schedule && (
          <span className={styles.schedule}>
            <FiCalendar />
            {schedule}
          </span>
        )}

        {showInfo && description && (
          <p className={styles.description}>
            <FiInfo />
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default TeacherCourseCard;