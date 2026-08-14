import { useEffect, useState } from "react";
import styles from "./Calendar.module.css";

import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";
import MiniCalendar from "../../../components/dashboard/MiniCalendar/MiniCalendar";

import {
  FiCalendar,
  FiClock,
  FiVideo,
  FiMapPin,
  FiUser,
  FiLink,
} from "react-icons/fi";

import useAuth from "../../../hooks/useAuth";
import { getSessions } from "../../../services/sessionService";

const weekdayColors = {
  شنبه: "#16a34a",
  یکشنبه: "#6514f1",
  دوشنبه: "#db2777",
  سه‌شنبه: "#4f46e5",
  چهارشنبه: "#ea580c",
  پنجشنبه: "#0891b2",
  جمعه: "#64748b",
};

const withProtocol = (url) => (/^https?:\/\//i.test(url) ? url : `https://${url}`);

const Calendar = () => {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadSessions = async () => {
      try {
        const data = await getSessions(user.token);
        setSessions(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    loadSessions();
  }, [user.token]);

  if (isLoading) return <p className={styles.loadingMsg}>در حال بارگذاری...</p>;

  const now = new Date();
  const upcoming = sessions
    .filter((s) => new Date(s.startTime) >= now)
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
  const past = sessions.filter((s) => new Date(s.startTime) < now);

  const renderCard = (item, index, isPast) => {
    const date = new Date(item.startTime);
    const weekday = date.toLocaleDateString("fa-IR", { weekday: "long" });
    const color = weekdayColors[weekday] || "#4f46e5";

    return (
      <div
        key={item._id}
        className={`${styles.card} ${isPast ? styles.pastCard : ""}`}
        style={{ animationDelay: `${index * 0.06}s`, "--accent": color }}
      >
        <div className={styles.dateBadge}>
          <span className={styles.dateDay}>
            {date.toLocaleDateString("fa-IR", { day: "numeric" })}
          </span>
          <span className={styles.dateMonth}>
            {date.toLocaleDateString("fa-IR", { month: "short" })}
          </span>
        </div>

        <div className={styles.cardBody}>
          <div className={styles.cardTop}>
            <h3>{item.title}</h3>
            {!isPast && <span className={styles.liveDot} />}
          </div>

          <p className={styles.courseLine}>{item.course?.title}</p>

          <div className={styles.metaRow}>
            <span className={styles.metaItem}>
              <FiClock />
              {weekday} —{" "}
              {date.toLocaleTimeString("fa-IR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
            <span className={styles.metaItem}>
              {item.mode === "online" ? <FiVideo /> : <FiMapPin />}
              {item.mode === "online" ? "آنلاین" : "حضوری"}
            </span>
            {item.teacher?.fullName && (
              <span className={styles.metaItem}>
                <FiUser />
                {item.teacher.fullName}
              </span>
            )}
          </div>

          {item.mode === "online" && item.meetingLink && !isPast && (
            <a
              href={withProtocol(item.meetingLink)}
              target="_blank"
              rel="noreferrer"
              className={styles.joinLink}
            >
              <FiLink />
              ورود به کلاس آنلاین
            </a>
          )}
        </div>
      </div>
    );
  };

  return (
    <section className={styles.calendar}>
      <PageHeader
        title="برنامه کلاس‌ها"
        subtitle="کلاس‌های پیش رو را مشاهده کنید."
      />
      <MiniCalendar sessions={sessions} />

      {error && <p className={styles.errorMsg}>{error}</p>}

      {sessions.length === 0 ? (
        <EmptyState
          icon={<FiCalendar />}
          title="کلاسی یافت نشد"
          description="فعلاً کلاسی برای دوره‌های شما برنامه‌ریزی نشده است"
        />
      ) : (
        <>
          {upcoming.length > 0 && (
            <>
              <h4 className={styles.sectionLabel}>
                <FiCalendar />
                کلاس‌های پیش رو
              </h4>
              <div className={styles.list}>
                {upcoming.map((item, i) => renderCard(item, i, false))}
              </div>
            </>
          )}

          {past.length > 0 && (
            <>
              <h4 className={styles.sectionLabel}>کلاس‌های گذشته</h4>
              <div className={styles.list}>
                {past.map((item, i) => renderCard(item, i, true))}
              </div>
            </>
          )}
        </>
      )}
    </section>
  );
};

export default Calendar;
