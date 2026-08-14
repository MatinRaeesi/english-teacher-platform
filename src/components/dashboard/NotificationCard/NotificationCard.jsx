import { FiMessageCircle, FiFileText, FiBookOpen, FiBell } from "react-icons/fi";
import styles from "./NotificationCard.module.css";

const iconByType = {
  message: <FiMessageCircle />,
  assignment: <FiFileText />,
  course: <FiBookOpen />,
  system: <FiBell />,
};

const typeClass = {
  message: styles.typeMessage,
  assignment: styles.typeAssignment,
  course: styles.typeCourse,
  system: styles.typeSystem,
};

const NotificationCard = ({ notification, onClick }) => {
  return (
    <button
      className={`${styles.card} ${!notification.isRead ? styles.unread : ""}`}
      onClick={onClick}
    >
      <span className={`${styles.icon} ${typeClass[notification.type] || styles.typeSystem}`}>
        {iconByType[notification.type] || <FiBell />}
      </span>

      <div className={styles.content}>
        <h4 className={styles.title}>{notification.title}</h4>
        <p className={styles.message}>{notification.message}</p>
        <span className={styles.time}>
          {new Date(notification.createdAt).toLocaleString("fa-IR", {
            hour: "2-digit",
            minute: "2-digit",
            month: "short",
            day: "numeric",
          })}
        </span>
      </div>

      {!notification.isRead && <span className={styles.dot} />}
    </button>
  );
};

export default NotificationCard;