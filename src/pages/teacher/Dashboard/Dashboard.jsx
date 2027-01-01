import SEO from "../../../components/SEO/SEO";

import { useEffect, useState } from "react";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import StatCard from "../../../components/dashboard/StatCard/StatCard";
import TeacherUpcomingClass from "../../../components/dashboard/TeacherUpcomingClass/TeacherUpcomingClass";
import TeacherAssignmentCard from "../../../components/dashboard/TeacherAssignmentCard/TeacherAssignmentCard";
import Card from "../../../components/ui/Card/Card";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";
import styles from "./Dashboard.module.css";

import useAuth from "../../../hooks/useAuth";
import { getCourses } from "../../../services/courseService";
import { getAssignments } from "../../../services/assignmentService";
import { getSessions } from "../../../services/sessionService";

import {
  FiBookOpen,
  FiUsers,
  FiFileText,
  FiCalendar,
} from "react-icons/fi";

export default function Dashboard() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [sessions, setSessions] = useState([]);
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

  const totalStudents = courses.reduce((sum, c) => sum + (c.students?.length || 0), 0);

  const upcomingSessions = sessions
    .filter((s) => new Date(s.startTime) >= new Date())
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime))
    .slice(0, 4);

  const recentAssignments = [...assignments]
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 4);

  const stats = [
    { title: "دوره های فعال", value: String(courses.length), icon: <FiBookOpen />, color: "primary" },
    { title: "دانشجویان", value: String(totalStudents), icon: <FiUsers />, color: "blue" },
    { title: "تکالیف فعال", value: String(assignments.length), icon: <FiFileText />, color: "orange" },
    { title: "کلاس‌های پیش رو", value: String(upcomingSessions.length), icon: <FiCalendar />, color: "green" },
  ];

  if (isLoading) return <p className={styles.loadingMsg}>در حال بارگذاری...</p>;

  return (
    <div className={styles.dashboardPage}>

      <SEO
        title="داشبورد استاد"
      />

      <PageHeader
        title={`سلام، ${user?.fullName || "استاد"} 👋`}
        subtitle="خلاصه‌ای از فعالیت‌های امروز شما"
      />

      {error && <p className={styles.errorMsg}>{error}</p>}

      <div className={styles.statsGrid}>
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className={styles.mainGrid}>
        <Card className={styles.sectionCard}>
          <h3 className={styles.sectionTitle}>کلاس‌های پیش رو</h3>
          <div className={styles.classesList}>
            {upcomingSessions.length === 0 ? (
              <EmptyState
                icon={<FiCalendar />}
                title="کلاسی یافت نشد"
                description="کلاس پیش‌رویی برنامه‌ریزی نشده است"
              />
            ) : (
              upcomingSessions.map((cls) => (
                <TeacherUpcomingClass
                  key={cls._id}
                  course={cls.course}
                  time={new Date(cls.startTime).toLocaleTimeString("fa-IR", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  studentsCount={cls.studentsCount}
                />
              ))
            )}
          </div>
        </Card>

        <Card className={styles.sectionCard}>
          <h3 className={styles.sectionTitle}>تکالیف اخیر</h3>
          <div className={styles.assignmentsList}>
            {recentAssignments.length === 0 ? (
              <EmptyState
                icon={<FiFileText />}
                title="تکلیفی یافت نشد"
                description="هنوز تکلیفی ثبت نکرده‌اید"
              />
            ) : (
              recentAssignments.map((a) => (
                <TeacherAssignmentCard
                  key={a._id}
                  title={a.title}
                  course={a.course}
                  submissions={a.submissions}
                  total={a.total}
                  dueDate={a.dueDate}
                />
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}