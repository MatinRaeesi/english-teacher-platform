import styles from "./UpcomingClass.module.css";
import { FiCalendar, FiClock, FiVideo } from "react-icons/fi";

const UpcomingClass = ({ title, date, time, mode = "آنلاین", onJoin, isJoining }) => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.icon}>
          <FiVideo />
        </div>
        <span>{mode}</span>
      </div>

      <h3>{title}</h3>

      <div className={styles.info}>
        <div>
          <FiCalendar />
          <span>{date}</span>
        </div>
        <div>
          <FiClock />
          <span>{time}</span>
        </div>
      </div>

      <button className={styles.button} onClick={onJoin} disabled={isJoining}>
        {isJoining ? "در حال ثبت..." : "ورود به کلاس"}
      </button>
    </div>
  );
};

export default UpcomingClass;