import styles from "./CourseCard.module.css";

import {
  FiClock,
  FiLayers,
  FiBookOpen,
  FiAward,
} from "react-icons/fi";

const levelStyles = {
  "مبتدی": styles.levelBeginner,
  "Beginner": styles.levelBeginner,
  "متوسط": styles.levelIntermediate,
  "Intermediate": styles.levelIntermediate,
  "پیشرفته": styles.levelAdvanced,
  "Advanced": styles.levelAdvanced,
};

const CourseCard = ({ course }) => {
  const levelClass = levelStyles[course.level] || styles.levelDefault;
  const resources = course.resources || [];

  return (
    <div className={styles.courseCard}>
      <div className={styles.imageWrapper}>
        <img
          src={course.image}
          alt={course.title}
          className={styles.courseImage}
        />
        {course.level && (
          <span className={`${styles.levelBadge} ${levelClass}`}>
            <FiAward />
            {course.level}
          </span>
        )}
      </div>

      <div className={styles.courseContent}>
        <h3>{course.title}</h3>

        <div className={styles.courseInfo}>
          <div className={styles.infoDuration}>
            <FiClock />
            <span>{course.duration}</span>
          </div>

          <div className={styles.infoSessions}>
            <FiLayers />
            <span>{course.sessions}</span>
          </div>
        </div>

        <div className={styles.resourcesSection}>
          <span className={styles.resourcesLabel}>
            <FiBookOpen />
            منابع دوره
          </span>

          <div className={styles.resourcesList}>
            {resources.length > 0 ? (
              resources.map((resource, i) => (
                <span key={i} className={styles.resourceTag}>
                  {resource}
                </span>
              ))
            ) : (
              <span className={styles.resourcesEmpty}>منبعی ثبت نشده</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;