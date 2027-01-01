import SEO from "../../../components/SEO/SEO";

import { useEffect, useState } from "react";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import StatCard from "../../../components/dashboard/StatCard/StatCard";
import Card from "../../../components/ui/Card/Card";
import Badge from "../../../components/ui/Badge/Badge";
import Avatar from "../../../components/ui/Avatar/Avatar";
import useAuth from "../../../hooks/useAuth";
import { getAdminDashboard } from "../../../services/adminService";
import styles from "./Dashboard.module.css";

import {
  FiUsers,
  FiBookOpen,
  FiAward,
  FiFlag,
  FiAlertCircle,
  FiUserPlus,
  FiLayers,
} from "react-icons/fi";

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      setIsLoading(true);
      setError("");
      try {
        const result = await getAdminDashboard(user.token);
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (user?.token) fetchDashboard();
  }, [user]);

  const statCards = data
    ? [
        {
          id: "totalUsers",
          label: "کل کاربران",
          value: data.stats.totalUsers,
          icon: <FiUsers />,
          tone: "primary",
        },
        {
          id: "activeCourses",
          label: "دوره‌های فعال",
          value: data.stats.activeCourses,
          icon: <FiBookOpen />,
          tone: "success",
        },
        {
          id: "teachersCount",
          label: "اساتید",
          value: data.stats.teachersCount,
          icon: <FiAward />,
          tone: "purple",
        },
        {
          id: "pendingReports",
          label: "درخواست‌های بررسی‌نشده",
          value: data.stats.pendingReports,
          icon: <FiFlag />,
          tone: "danger",
        },
      ]
    : [];

  return (
    <div className={styles.dashboardPage}>

      <SEO
        title="داشبورد دانشجو"
      />

      <PageHeader
        title={`سلام، ${user?.fullName || "ادمین"} 👋`}
        subtitle="نمای کلی از وضعیت پلتفرم"
      />

      {error && (
        <div className={styles.errorBox}>
          <FiAlertCircle /> {error}
        </div>
      )}

      {isLoading ? (
        <div className={styles.loadingBox}>
          <span className={styles.spinner} />
          در حال بارگذاری اطلاعات...
        </div>
      ) : (
        data && (
          <>
            <div className={styles.statsGrid}>
              {statCards.map((stat) => (
                <div
                  key={stat.id}
                  className={`${styles.statCardWrap} ${styles[`tone-${stat.tone}`]}`}
                >
                  <span className={styles.statIcon}>{stat.icon}</span>
                  <StatCard label={stat.label} value={stat.value} />
                </div>
              ))}
            </div>

            <div className={styles.mainGrid}>
              <Card className={styles.sectionCard}>
                <div className={styles.sectionHeader}>
                  <span
                    className={`${styles.smallIcon} ${styles["tone-primary"]}`}
                  >
                    <FiUserPlus />
                  </span>
                  <h3 className={styles.sectionTitle}>کاربران اخیر</h3>
                </div>

                <div className={styles.list}>
                  {data.recentUsers.length === 0 && (
                    <p className={styles.emptyText}>کاربری یافت نشد</p>
                  )}
                  {data.recentUsers.map((u) => (
                    <div key={u._id} className={styles.listRow}>
                      <div className={styles.userCell}>
                        <Avatar name={u.fullName} size="sm" />
                        <span>{u.fullName}</span>
                      </div>
                      <Badge variant={u.role === "teacher" ? "purple" : "gray"}>
                        {u.role === "teacher" ? "استاد" : "دانشجو"}
                      </Badge>
                      <span className={styles.date}>
                        {new Date(u.createdAt).toLocaleDateString("fa-IR")}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className={styles.sectionCard}>
                <div className={styles.sectionHeader}>
                  <span
                    className={`${styles.smallIcon} ${styles["tone-success"]}`}
                  >
                    <FiLayers />
                  </span>
                  <h3 className={styles.sectionTitle}>دوره‌های اخیر</h3>
                </div>

                <div className={styles.list}>
                  {data.recentCourses.length === 0 && (
                    <p className={styles.emptyText}>دوره‌ای یافت نشد</p>
                  )}
                  {data.recentCourses.map((c) => (
                    <div key={c._id} className={styles.listRow}>
                      <div>
                        <div className={styles.courseTitle}>{c.title}</div>
                        <div className={styles.courseTeacher}>{c.teacherName}</div>
                      </div>
                      <Badge variant={c.status === "active" ? "success" : "gray"}>
                        {c.status === "active" ? "فعال" : "پیش‌نویس"}
                      </Badge>
                      <span className={styles.date}>{c.studentsCount} دانشجو</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </>
        )
      )}
    </div>
  );
}