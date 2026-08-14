import { useEffect, useState } from "react";
import styles from "./Courses.module.css";

import CourseCard from "../../../components/dashboard/CourseCard/CourseCard";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";

import { FiBookOpen } from "react-icons/fi";

import useAuth from "../../../hooks/useAuth";
import { getCourses } from "../../../services/courseService";

const Courses = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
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

  if (isLoading) return <p className={styles.loadingMsg}>در حال بارگذاری...</p>;

  return (
    <div className={styles.courses}>
      <section className={styles.header}>
        <h1>دوره های من</h1>
        <p>تمام دوره‌هایی که در آن‌ها ثبت نام کرده‌ای را مشاهده کن.</p>
      </section>

      {error && <p className={styles.errorMsg}>{error}</p>}

      <section className={styles.list}>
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
              image={course.image}
              description={course.description}
              teacher={course.teacher}
              schedule={course.schedule}
              lessonsCount={course.lessonsCount}
              resources={course.resources}
            />
          ))
        )}
      </section>
    </div>
  );
};

export default Courses;