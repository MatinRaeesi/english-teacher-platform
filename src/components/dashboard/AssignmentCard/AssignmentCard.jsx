import styles from "./AssignmentCard.module.css";
import { FiFileText, FiCheckCircle, FiClock } from "react-icons/fi";

const AssignmentCard = ({ title, date, status }) => {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>
        <FiFileText />
      </div>

      <div className={styles.content}>
        <h3>{title}</h3>
        <p>تاریخ تحویل: {date}</p>
      </div>

      <div className={status === "completed" ? styles.completed : styles.pending}>
        {status === "completed" ? (
          <>
            <FiCheckCircle />
            انجام شده
          </>
        ) : (
          <>
            <FiClock />
            در انتظار
          </>
        )}
      </div>
    </div>
  );
};

export default AssignmentCard;