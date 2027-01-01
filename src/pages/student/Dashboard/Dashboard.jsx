import SEO from "../../../components/SEO/SEO";

import { useEffect, useState } from "react";
import styles from "./Dashboard.module.css";

import StatCard from "../../../components/dashboard/StatCard/StatCard";
import CourseCard from "../../../components/dashboard/CourseCard/CourseCard";
import AssignmentCard from "../../../components/dashboard/AssignmentCard/AssignmentCard";
import UpcomingClass from "../../../components/dashboard/UpcomingClass/UpcomingClass";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";

import useAuth from "../../../hooks/useAuth";
import { getCourses } from "../../../services/courseService";
import { getAssignments } from "../../../services/assignmentService";
import { getSessions, markAttendance } from "../../../services/sessionService";

import {
  FiBookOpen,
  FiCheckCircle,
  FiClock,
  FiTrendingUp,
  FiCalendar,
  FiFileText,
} from "react-icons/fi";

const Dashboard = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [studyHours, setStudyHours] = useState(user.studyHours || 0);
  const [isJoining, setIsJoining] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [coursesData, assignmentsData, sessionsData] = await Promise.all([
          getCourses(user.token),
          getAssignments(user.token),
          getSessions(user.token),
        ]);
        setCourses(coursesData);
        setAssignments(assignmentsData);
        setSessions(sessionsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    loadDashboard();
  }, [user.token]);

  const avgProgress =
    courses.length > 0
      ? Math.round(
          courses.reduce((sum, c) => sum + (c.progress || 0), 0) /
            courses.length,
        )
      : 0;

  const completedAssignmentsCount = assignments.filter(
    (a) => a.status === "completed" || a.status === "graded",
  ).length;

  const nextSession = sessions
    .filter((s) => new Date(s.startTime) >= new Date())
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime))[0];

  const latestAssignments = [...assignments]
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 3);

  const handleJoinSession = async () => {
    if (!nextSession) return;
    setIsJoining(true);
    try {
      const result = await markAttendance(nextSession._id, user.token);
      setStudyHours(result.studyHours);

      const stored = JSON.parse(localStorage.getItem("user"));
      localStorage.setItem(
        "user",
        JSON.stringify({ ...stored, studyHours: result.studyHours }),
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setIsJoining(false);
    }
  };

  const stats = [
    {
      title: "دوره های فعال",
      value: String(courses.length),
      icon: <FiBookOpen />,
      color: "primary",
    },
    {
      title: "تکالیف انجام شده",
      value: String(completedAssignmentsCount),
      icon: <FiCheckCircle />,
      color: "green",
    },
    {
      title: "ساعت یادگیری",
      value: String(Math.round(studyHours)),
      icon: <FiClock />,
      color: "orange",
    },
    {
      title: "پیشرفت",
      value: `${avgProgress}%`,
      icon: <FiTrendingUp />,
      color: "blue",
    },
  ];

  if (isLoading) return <p className={styles.loadingMsg}>در حال بارگذاری...</p>;

  return (
    <div className={styles.dashboard}>

      <SEO
        title="داشبورد دانشجو"
      />

      <section className={styles.header}>
        <h1>داشبورد دانشجو</h1>
        <p>مسیر یادگیری زبانت را ادامه بده 🚀</p>
      </section>

      {error && <p className={styles.errorMsg}>{error}</p>}

      <section className={styles.stats}>
        {stats.map((item, index) => (
          <StatCard key={index} {...item} />
        ))}
      </section>

      <section className={styles.grid}>
        <div>
          <h2>دوره های من</h2>
          {courses.length === 0 ? (
            <EmptyState
              icon={<FiBookOpen />}
              title="دوره‌ای یافت نشد"
              description="هنوز در دوره‌ای ثبت‌نام نکرده‌اید"
            />
          ) : (
            courses.map((course) => (
              <CourseCard
                key={course._id}
                title={course.title}
                level={course.level}
                progress={course.progress || 0}
              />
            ))
          )}
        </div>

        <div>
          <h2>کلاس بعدی</h2>
          {nextSession ? (
            <UpcomingClass
              title={nextSession.title}
              date={new Date(nextSession.startTime).toLocaleDateString(
                "fa-IR",
                {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                },
              )}
              time={new Date(nextSession.startTime).toLocaleTimeString(
                "fa-IR",
                {
                  hour: "2-digit",
                  minute: "2-digit",
                },
              )}
              mode={nextSession.mode === "online" ? "آنلاین" : "حضوری"}
              onJoin={handleJoinSession}
              isJoining={isJoining}
            />
          ) : (
            <EmptyState
              icon={<FiCalendar />}
              title="کلاسی یافت نشد"
              description="کلاس پیش‌رویی برنامه‌ریزی نشده است"
            />
          )}
        </div>
      </section>

      <section className={styles.assignment}>
        <h2>آخرین تکالیف</h2>
        {latestAssignments.length === 0 ? (
          <EmptyState
            icon={<FiFileText />}
            title="تکلیفی یافت نشد"
            description="فعلاً تکلیفی برای دوره‌های شما ثبت نشده است"
          />
        ) : (
          latestAssignments.map((item) => (
            <AssignmentCard
              key={item._id}
              title={item.title}
              date={new Date(item.dueDate).toLocaleDateString("fa-IR")}
              status={item.status}
            />
          ))
        )}
      </section>
    </div>
  );
};

export default Dashboard;
