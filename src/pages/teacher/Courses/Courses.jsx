import { useEffect, useState } from "react";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import TeacherCourseCard from "../../../components/dashboard/TeacherCourseCard/TeacherCourseCard";
import AddCourseModal from "../../../components/dashboard/AddCourseModal/AddCourseModal";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";
import { FiBookOpen } from "react-icons/fi";
import useAuth from "../../../hooks/useAuth";
import { getCourses } from "../../../services/courseService";
import styles from "./Courses.module.css";

export default function Courses() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);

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

  useEffect(() => {
    loadCourses();
  }, [user.token]);

  if (isLoading) return <p className={styles.loadingMsg}>در حال بارگذاری...</p>;

  return (
    <div className={styles.coursesPage}>
      <PageHeader
        title="دوره های من"
        subtitle="مدیریت دوره هایی که در حال تدریس آن ها هستید"
        actionLabel="افزودن دوره"
        onAction={() => setIsAddOpen(true)}
      />

      {error && <p className={styles.errorMsg}>{error}</p>}

      {courses.length === 0 ? (
        <EmptyState
          icon={<FiBookOpen />}
          title="دوره‌ای یافت نشد"
          description="هنوز دوره‌ای برای شما ثبت نشده — یک دوره جدید اضافه کنید"
        />
      ) : (
        <div className={styles.coursesGrid}>
          {courses.map((course) => (
            <TeacherCourseCard
              key={course._id}
              title={course.title}
              level={course.level}
              image={course.image}
              description={course.description}
              studentsCount={course.students.length}
              lessonsCount={course.lessonsCount}
              schedule={course.schedule}
              status={course.status}
            />
          ))}
        </div>
      )}

      <AddCourseModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onCreated={loadCourses}
      />
    </div>
  );
}