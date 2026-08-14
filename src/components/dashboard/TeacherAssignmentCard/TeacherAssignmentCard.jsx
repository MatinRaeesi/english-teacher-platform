import styles from "./TeacherAssignmentCard.module.css";
import { FiFileText, FiUsers } from "react-icons/fi";

const TeacherAssignmentCard = ({ title, course, submissions, total, dueDate }) => {
  const ratio = total > 0 ? Math.round((submissions / total) * 100) : 0;

  return (
    <div className={styles.card}>
      <div className={styles.icon}>
        <FiFileText />
      </div>

      <div className={styles.content}>
        <h4 className={styles.title}>{title}</h4>
        <p className={styles.course}>{course}</p>
        <span className={styles.dueDate}>
          مهلت: {new Date(dueDate).toLocaleDateString("fa-IR")}
        </span>
      </div>

      <div className={styles.submissionInfo}>
        <div className={styles.submissionCount}>
          <FiUsers />
          {submissions}/{total}
        </div>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${ratio}%` }} />
        </div>
      </div>
    </div>
  );
};

export default TeacherAssignmentCard;