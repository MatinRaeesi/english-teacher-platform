import { useEffect, useState } from "react";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import Card from "../../../components/ui/Card/Card";
import Avatar from "../../../components/ui/Avatar/Avatar";
import Select from "../../../components/ui/Select/Select";
import Input from "../../../components/ui/Input/Input";
import Button from "../../../components/ui/Button/Button";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";
import useAuth from "../../../hooks/useAuth";
import { getCourses, updateCourseStatus } from "../../../services/courseService";
import styles from "./Courses.module.css";

import {
  FiSearch,
  FiFilter,
  FiBookOpen,
  FiUser,
  FiUsers,
  FiCalendar,
  FiCheckCircle,
  FiEdit3,
  FiEyeOff,
  FiEye,
} from "react-icons/fi";

const statusOptions = [
  { value: "all", label: "همه وضعیت‌ها" },
  { value: "active", label: "فعال" },
  { value: "draft", label: "پیش‌نویس" },
];

const levelColors = {
  Beginner: "green",
  Intermediate: "orange",
  Advanced: "primary",
};

export default function Courses() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const data = await getCourses(user.token);
        setCourses(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    loadCourses();
  }, [user.token]);

  const filtered = courses.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const toggleStatus = async (id) => {
    try {
      const updated = await updateCourseStatus(id, user.token);
      setCourses(courses.map((c) => (c._id === id ? updated : c)));
    } catch (err) {
      setError(err.message);
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loadingBox}>
        <span className={styles.spinner} />
        در حال بارگذاری...
      </div>
    );
  }

  return (
    <div className={styles.coursesPage}>
      <PageHeader
        title="مدیریت دوره‌ها"
        subtitle="مشاهده و مدیریت تمام دوره‌های پلتفرم"
      />

      {error && <p className={styles.errorMsg}>{error}</p>}

      <Card className={styles.filtersCard}>
        <div className={styles.searchWrap}>
          <FiSearch className={styles.searchIcon} />
          <Input
            placeholder="جستجو بر اساس نام دوره..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className={styles.selectWrap}>
          <FiFilter className={styles.filterIcon} />
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={statusOptions}
          />
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<FiBookOpen />}
          title="دوره‌ای یافت نشد"
          description="فیلترها یا عبارت جستجو را تغییر دهید"
        />
      ) : (
        <>
          {/* جدول — فقط دسکتاپ/تبلت */}
          <Card className={`${styles.tableCard} ${styles.desktopOnly}`}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>
                    <FiBookOpen /> عنوان دوره
                  </th>
                  <th>
                    <FiUser /> استاد
                  </th>
                  <th>
                    <FiUsers /> تعداد دانشجو
                  </th>
                  <th>وضعیت</th>
                  <th>
                    <FiCalendar /> تاریخ ایجاد
                  </th>
                  <th>عملیات</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c._id}>
                    <td>
                      <div className={styles.courseCell}>
                        <div className={styles.courseIcon}>
                          <FiBookOpen />
                        </div>
                        <div className={styles.courseInfo}>
                          <span className={styles.courseTitle}>{c.title}</span>
                          {c.level && (
                            <span
                              className={`${styles.levelTag} ${
                                styles[levelColors[c.level] || "primary"]
                              }`}
                            >
                              {c.level}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className={styles.teacherCell}>
                        <Avatar src={c.teacher?.avatarUrl} name={c.teacher?.fullName} size="sm" />
                        <span>{c.teacher?.fullName}</span>
                      </div>
                    </td>
                    <td>
                      <span className={styles.studentsCount}>
                        <FiUsers />
                        {c.students.length}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`${styles.statusPill} ${
                          c.status === "active" ? styles.statusActive : styles.statusDraft
                        }`}
                      >
                        {c.status === "active" ? <FiCheckCircle /> : <FiEdit3 />}
                        {c.status === "active" ? "فعال" : "پیش‌نویس"}
                      </span>
                    </td>
                    <td className={styles.dateCell}>
                      {new Date(c.createdAt).toLocaleDateString("fa-IR")}
                    </td>
                    <td>
                      <Button variant="secondary" onClick={() => toggleStatus(c._id)}>
                        {c.status === "active" ? <FiEyeOff /> : <FiEye />}
                        {c.status === "active" ? "غیرفعال‌سازی" : "انتشار"}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          {/* کارت‌ها — فقط موبایل */}
          <div className={styles.mobileOnly}>
            {filtered.map((c) => (
              <Card key={c._id} className={styles.mobileCourseCard}>
                <div className={styles.mobileCardTop}>
                  <div className={styles.courseIcon}>
                    <FiBookOpen />
                  </div>
                  <div className={styles.courseInfo}>
                    <span className={styles.courseTitle}>{c.title}</span>
                    {c.level && (
                      <span
                        className={`${styles.levelTag} ${
                          styles[levelColors[c.level] || "primary"]
                        }`}
                      >
                        {c.level}
                      </span>
                    )}
                  </div>
                  <span
                    className={`${styles.statusPill} ${
                      c.status === "active" ? styles.statusActive : styles.statusDraft
                    }`}
                  >
                    {c.status === "active" ? <FiCheckCircle /> : <FiEdit3 />}
                    {c.status === "active" ? "فعال" : "پیش‌نویس"}
                  </span>
                </div>

                <div className={styles.mobileCardMeta}>
                  <div className={styles.teacherCell}>
                    <Avatar src={c.teacher?.avatarUrl} name={c.teacher?.fullName} size="sm" />
                    <span>{c.teacher?.fullName}</span>
                  </div>

                  <span className={styles.studentsCount}>
                    <FiUsers />
                    {c.students.length} دانشجو
                  </span>

                  <span className={styles.dateCell}>
                    <FiCalendar />
                    {new Date(c.createdAt).toLocaleDateString("fa-IR")}
                  </span>
                </div>

                <Button
                  variant="secondary"
                  onClick={() => toggleStatus(c._id)}
                  className={styles.mobileActionBtn}
                >
                  {c.status === "active" ? <FiEyeOff /> : <FiEye />}
                  {c.status === "active" ? "غیرفعال‌سازی" : "انتشار"}
                </Button>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}