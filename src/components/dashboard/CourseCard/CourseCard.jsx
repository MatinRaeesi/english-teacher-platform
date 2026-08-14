import { useState } from "react";
import styles from "./CourseCard.module.css";
import {
  FiBookOpen,
  FiUser,
  FiCalendar,
  FiLayers,
  FiInfo,
  FiTrendingUp,
} from "react-icons/fi";

const BACKEND_URL = import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000";

const levelColors = {
  Beginner: "green",
  Intermediate: "orange",
  Advanced: "primary",
};

const CourseCard = ({
  title,
  level,
  progress = 0,
  image,
  description,
  teacher,
  schedule,
  lessonsCount,
  resources = [],
}) => {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper} onClick={() => setShowInfo((v) => !v)}>
        {image ? (
          <img src={`${BACKEND_URL}${image}`} alt={title} className={styles.image} />
        ) : (
          <div className={styles.imagePlaceholder}>
            <FiBookOpen />
          </div>
        )}
        {level && (
          <span className={`${styles.levelBadge} ${styles[levelColors[level] || "primary"]}`}>
            {level}
          </span>
        )}
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>

        {teacher?.fullName && (
          <p className={styles.teacherName}>
            <FiUser />
            {teacher.fullName}
          </p>
        )}

        <div className={styles.meta}>
          {lessonsCount > 0 && (
            <span>
              <FiLayers />
              {lessonsCount} جلسه
            </span>
          )}
          {schedule && (
            <span>
              <FiCalendar />
              {schedule}
            </span>
          )}
        </div>

        <div className={styles.progressInfo}>
          <p>
            <FiTrendingUp />
            میزان پیشرفت
          </p>
          <strong>{progress}%</strong>
        </div>

        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${progress}%` }} />
        </div>

        <button className={styles.button} onClick={() => setShowInfo((v) => !v)}>
          <FiInfo />
          {showInfo ? "بستن جزئیات" : "مشاهده دوره"}
        </button>

        {showInfo && (
          <div className={styles.detailsBox}>
            {description && <p className={styles.description}>{description}</p>}

            {resources.length > 0 && (
              <div className={styles.resourcesBox}>
                <span className={styles.resourcesLabel}>منابع و کتاب‌ها:</span>
                <div className={styles.resourceList}>
                  {resources.map((r, i) => (
                    <span key={i} className={styles.resourceChip}>
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseCard;