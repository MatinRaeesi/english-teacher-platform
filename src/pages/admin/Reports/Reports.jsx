import { useEffect, useState } from "react";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import StatCard from "../../../components/dashboard/StatCard/StatCard";
import Card from "../../../components/ui/Card/Card";
import Badge from "../../../components/ui/Badge/Badge";
import Button from "../../../components/ui/Button/Button";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";

import {
  FiUsers,
  FiBookOpen,
  FiAlertTriangle,
  FiCheckCircle,
  FiClock,
  FiStar,
  FiTrendingUp,
  FiFlag,
  FiUser,
  FiCalendar,
} from "react-icons/fi";

import useAuth from "../../../hooks/useAuth";
import { getUsers } from "../../../services/userService";
import {
  getCourses,
  getCoursePerformance,
} from "../../../services/courseService";
import {
  getReports,
  updateReportStatus,
} from "../../../services/reportService";

import styles from "./Reports.module.css";

export default function Reports() {
  const { user } = useAuth();

  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [performance, setPerformance] = useState([]);
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const [usersData, coursesData, performanceData, reportsData] =
        await Promise.all([
          getUsers(user.token),
          getCourses(user.token),
          getCoursePerformance(user.token),
          getReports(user.token),
        ]);
      setUsers(usersData);
      setCourses(coursesData);
      setPerformance(performanceData);
      setReports(reportsData);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user.token]);

  const handleResolve = async (id) => {
    try {
      await updateReportStatus(id, "resolved", user.token);
      setReports((prev) =>
        prev.map((r) => (r._id === id ? { ...r, status: "resolved" } : r)),
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const pendingReportsCount = reports.filter(
    (r) => r.status === "pending",
  ).length;
  const activeCoursesCount = courses.filter(
    (c) => c.status === "active",
  ).length;

  const stats = [
    {
      title: "کل کاربران",
      value: String(users.length),
      icon: <FiUsers />,
      color: "primary",
    },
    {
      title: "دوره‌های فعال",
      value: String(activeCoursesCount),
      icon: <FiBookOpen />,
      color: "green",
    },
    {
      title: "گزارش‌های در انتظار",
      value: String(pendingReportsCount),
      icon: <FiAlertTriangle />,
      color: "orange",
    },
    {
      title: "کل گزارش‌ها",
      value: String(reports.length),
      icon: <FiFlag />,
      color: "blue",
    },
  ];

  if (isLoading) {
    return (
      <div className={styles.loadingBox}>
        <span className={styles.spinner} />
        در حال بارگذاری...
      </div>
    );
  }

  return (
    <div className={styles.reportsPage}>
      <PageHeader
        title="گزارش‌ها"
        subtitle="آمار عملکرد پلتفرم و موارد گزارش‌شده"
      />

      {error && <p className={styles.errorMsg}>{error}</p>}

      <div className={styles.statsGrid}>
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <Card className={styles.sectionCard}>
        <h3 className={styles.sectionTitle}>
          <span className={`${styles.titleIcon} ${styles.iconPurple}`}>
            <FiTrendingUp />
          </span>
          عملکرد دوره‌ها
        </h3>

        {performance.length === 0 ? (
          <EmptyState icon={<FiBookOpen />} title="دوره‌ای یافت نشد" />
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>دوره</th>
                  <th>نرخ تکمیل</th>
                  <th>میانگین امتیاز</th>
                </tr>
              </thead>
              <tbody>
                {performance.map((c) => (
                  <tr key={c._id}>
                    <td className={styles.courseNameCell}>{c.title}</td>
                    <td>
                      <div className={styles.completionCell}>
                        <div className={styles.completionBar}>
                          <div
                            className={styles.completionFill}
                            style={{ width: `${c.completionRate}%` }}
                          />
                        </div>
                        <span>{c.completionRate}%</span>
                      </div>
                    </td>
                    <td>
                      {c.avgRating ? (
                        <span className={styles.ratingCell}>
                          <FiStar className={styles.starIcon} />
                          {c.avgRating}
                          <span className={styles.ratingsCount}>
                            ({c.ratingsCount})
                          </span>
                        </span>
                      ) : (
                        <span className={styles.noRating}>
                          هنوز امتیازی ثبت نشده
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card className={styles.sectionCard}>
        <h3 className={styles.sectionTitle}>
          <span className={`${styles.titleIcon} ${styles.iconRed}`}>
            <FiFlag />
          </span>
          موارد گزارش‌شده
        </h3>

        {reports.length === 0 ? (
          <EmptyState
            icon={<FiFlag />}
            title="گزارشی وجود ندارد"
            description="فعلاً هیچ کاربری چیزی گزارش نکرده است"
          />
        ) : (
          <div className={styles.issuesList}>
            {reports.map((issue) => (
              <div key={issue._id} className={styles.issueRow}>
                <div className={styles.issueIcon}>
                  <FiAlertTriangle />
                </div>

                <div className={styles.issueContent}>
                  <div className={styles.issueTitle}>{issue.reason}</div>
                  {issue.description && (
                    <p className={styles.issueDescription}>
                      {issue.description}
                    </p>
                  )}
                  <div className={styles.issueMeta}>
                    <span>
                      <FiUser />
                      {issue.reporter?.fullName}
                    </span>
                    <span>
                      <FiCalendar />
                      {new Date(issue.createdAt).toLocaleDateString("fa-IR")}
                    </span>
                  </div>
                </div>

                <div className={styles.issueActions}>
                  <Badge
                    variant={issue.status === "resolved" ? "success" : "danger"}
                  >
                    {issue.status === "resolved" ? (
                      <>
                        <FiCheckCircle /> حل‌شده
                      </>
                    ) : (
                      <>
                        <FiClock /> در انتظار بررسی
                      </>
                    )}
                  </Badge>
                  {issue.status === "pending" && (
                    <Button
                      variant="secondary"
                      onClick={() => handleResolve(issue._id)}
                    >
                      <FiCheckCircle />
                      علامت‌گذاری به‌عنوان حل‌شده
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
