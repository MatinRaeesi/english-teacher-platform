import { useEffect, useState } from "react";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import Select from "../../../components/ui/Select/Select";
import Input from "../../../components/ui/Input/Input";
import Button from "../../../components/ui/Button/Button";
import Modal from "../../../components/ui/Modal/Modal";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";
import MiniCalendar from "../../../components/dashboard/MiniCalendar/MiniCalendar";
import {
  FiCalendar,
  FiClock,
  FiUser,
  FiUsers,
  FiVideo,
  FiMapPin,
  FiLink,
} from "react-icons/fi";
import useAuth from "../../../hooks/useAuth";
import { getCourses } from "../../../services/courseService";
import { getSessions, createSession } from "../../../services/sessionService";
import styles from "./Schedule.module.css";

const weekdayColors = {
  شنبه: "#16a34a",
  یکشنبه: "#6514f1",
  دوشنبه: "#db2777",
  "سه‌شنبه": "#4f46e5",
  چهارشنبه: "#ea580c",
  پنجشنبه: "#0891b2",
  جمعه: "#64748b",
};

const withProtocol = (url) => (/^https?:\/\//i.test(url) ? url : `https://${url}`);

export default function Schedule() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: "",
    course: "",
    assignTarget: "all",
    assignedTo: "",
    date: "",
    time: "",
    duration: "60",
    mode: "online",
    meetingLink: "",
  });

  const loadData = async () => {
    try {
      const [sessionsData, coursesData] = await Promise.all([
        getSessions(user.token),
        getCourses(user.token),
      ]);
      setSessions(sessionsData);
      setCourses(coursesData);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user.token]);

  const selectedCourse = courses.find((c) => c._id === form.course);

  const resetModal = () => {
    setForm({
      title: "",
      course: "",
      assignTarget: "all",
      assignedTo: "",
      date: "",
      time: "",
      duration: "60",
      mode: "online",
      meetingLink: "",
    });
    setIsModalOpen(false);
  };

  const handleCreate = async () => {
    if (!form.title || !form.course || !form.date || !form.time) {
      setError("عنوان، دوره و زمان کلاس الزامی است");
      return;
    }
    setIsSubmitting(true);
    setError("");
    try {
      const startTime = new Date(`${form.date}T${form.time}`);
      await createSession(
        {
          title: form.title,
          course: form.course,
          assignedTo: form.assignTarget === "specific" ? form.assignedTo : null,
          startTime,
          duration: Number(form.duration),
          mode: form.mode,
          meetingLink: form.meetingLink,
        },
        user.token
      );
      resetModal();
      loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <p className={styles.loadingMsg}>در حال بارگذاری...</p>;

  const now = new Date();
  const upcoming = sessions
    .filter((s) => new Date(s.startTime) >= now)
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
  const past = sessions.filter((s) => new Date(s.startTime) < now);

  const renderSession = (s, index, isPast) => {
    const date = new Date(s.startTime);
    const weekday = date.toLocaleDateString("fa-IR", { weekday: "long" });
    const color = weekdayColors[weekday] || "#4f46e5";

    return (
      <div
        key={s._id}
        className={`${styles.card} ${isPast ? styles.pastCard : ""}`}
        style={{ animationDelay: `${index * 0.06}s`, "--accent": color }}
      >
        <div className={styles.sessionDate}>
          <span className={styles.day}>{date.toLocaleDateString("fa-IR", { day: "numeric" })}</span>
          <span className={styles.month}>{date.toLocaleDateString("fa-IR", { month: "short" })}</span>
        </div>

        <div className={styles.sessionInfo}>
          <div className={styles.cardTop}>
            <h3>{s.title}</h3>
            {!isPast && <span className={styles.liveDot} />}
          </div>
          <p className={styles.courseName}>{s.course}</p>
          <div className={styles.metaRow}>
            <span className={styles.metaItem}>
              <FiClock />
              {weekday} —{" "}
              {date.toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" })}
            </span>
            <span className={styles.metaItem}>
              {s.mode === "online" ? <FiVideo /> : <FiMapPin />}
              {s.mode === "online" ? "آنلاین" : "حضوری"}
            </span>
            <span className={styles.metaItem}>
              {s.assignedTo ? <FiUser /> : <FiUsers />}
              {s.assignedTo || `${s.studentsCount} دانشجو`}
            </span>
          </div>

          {s.mode === "online" && s.meetingLink && !isPast && (
            <a
              href={withProtocol(s.meetingLink)}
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
    <div className={styles.schedulePage}>
      <PageHeader
        title="برنامه‌ی کلاس‌ها"
        subtitle="برای هر دانشجو یا کل دوره، کلاس اختصاصی بساز"
        actionLabel="کلاس جدید"
        onAction={() => setIsModalOpen(true)}
      />

      <MiniCalendar sessions={sessions} />

      {error && <p className={styles.errorMsg}>{error}</p>}

      {sessions.length === 0 ? (
        <EmptyState
          icon={<FiCalendar />}
          title="کلاسی ثبت نشده"
          description="با دکمه‌ی «کلاس جدید» اولین کلاس را برنامه‌ریزی کنید"
        />
      ) : (
        <>
          <h4 className={styles.sectionLabel}>
            <FiCalendar />
            کلاس‌های پیش رو
          </h4>
          <div className={styles.list}>
            {upcoming.length === 0 ? (
              <p className={styles.emptyInline}>کلاس پیش‌رویی وجود ندارد</p>
            ) : (
              upcoming.map((s, i) => renderSession(s, i, false))
            )}
          </div>

          {past.length > 0 && (
            <>
              <h4 className={styles.sectionLabel}>کلاس‌های گذشته</h4>
              <div className={styles.list}>{past.map((s, i) => renderSession(s, i, true))}</div>
            </>
          )}
        </>
      )}

      <Modal isOpen={isModalOpen} onClose={resetModal} title="ایجاد کلاس جدید">
        <div className={styles.modalForm}>
          <Input
            label="عنوان کلاس"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <div className={styles.field}>
            <label>دوره</label>
            <Select
              value={form.course}
              onChange={(e) =>
                setForm({ ...form, course: e.target.value, assignedTo: "" })
              }
              options={[
                { value: "", label: "انتخاب دوره" },
                ...courses.map((c) => ({ value: c._id, label: c.title })),
              ]}
            />
          </div>

          {form.course && (
            <div className={styles.field}>
              <label>مخاطب کلاس</label>
              <div className={styles.targetToggle}>
                <button
                  type="button"
                  className={form.assignTarget === "all" ? styles.targetActive : ""}
                  onClick={() =>
                    setForm({ ...form, assignTarget: "all", assignedTo: "" })
                  }
                >
                  <FiUsers />
                  همه دانشجویان دوره
                </button>
                <button
                  type="button"
                  className={form.assignTarget === "specific" ? styles.targetActive : ""}
                  onClick={() => setForm({ ...form, assignTarget: "specific" })}
                >
                  <FiUser />
                  دانشجوی خاص
                </button>
              </div>
            </div>
          )}

          {form.course && form.assignTarget === "specific" && (
            <div className={styles.field}>
              <label>انتخاب دانشجو</label>
              <Select
                value={form.assignedTo}
                onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
                options={[
                  { value: "", label: "انتخاب دانشجو" },
                  ...(selectedCourse?.students || []).map((s) => ({
                    value: s._id,
                    label: s.fullName,
                  })),
                ]}
              />
            </div>
          )}

          <div className={styles.row}>
            <Input
              label="تاریخ"
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
            <Input
              label="ساعت"
              type="time"
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
            />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label>مدت (دقیقه)</label>
              <Select
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                options={[
                  { value: "30", label: "۳۰ دقیقه" },
                  { value: "45", label: "۴۵ دقیقه" },
                  { value: "60", label: "۶۰ دقیقه" },
                  { value: "90", label: "۹۰ دقیقه" },
                ]}
              />
            </div>
            <div className={styles.field}>
              <label>نوع کلاس</label>
              <Select
                value={form.mode}
                onChange={(e) => setForm({ ...form, mode: e.target.value })}
                options={[
                  { value: "online", label: "آنلاین" },
                  { value: "offline", label: "حضوری" },
                ]}
              />
            </div>
          </div>

          {form.mode === "online" && (
            <Input
              label="لینک جلسه (اختیاری)"
              value={form.meetingLink}
              onChange={(e) => setForm({ ...form, meetingLink: e.target.value })}
              icon={<FiLink />}
            />
          )}

          {error && <p className={styles.errorMsg}>{error}</p>}

          <div className={styles.modalActions}>
            <Button variant="secondary" onClick={resetModal}>
              انصراف
            </Button>
            <Button variant="primary" onClick={handleCreate} disabled={isSubmitting}>
              {isSubmitting ? "در حال ایجاد..." : "ایجاد کلاس"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}