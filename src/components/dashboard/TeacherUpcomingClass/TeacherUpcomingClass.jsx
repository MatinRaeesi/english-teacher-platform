import styles from "./TeacherUpcomingClass.module.css";
import { FiUsers, FiClock } from "react-icons/fi";

const TeacherUpcomingClass = ({ course, time, studentsCount }) => {
  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <h4 className={styles.course}>{course}</h4>

        <div className={styles.meta}>
          <span>
            <FiClock />
            {time}
          </span>
          <span>
            <FiUsers />
            {studentsCount} دانشجو
          </span>
        </div>
      </div>
    </div>
  );
};

export default TeacherUpcomingClass;