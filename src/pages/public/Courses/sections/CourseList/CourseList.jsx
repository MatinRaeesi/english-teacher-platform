import { useTranslation } from "react-i18next";

import styles from "./CourseList.module.css";

import CourseCard from "../../../../../components/ui/CourseCard/CourseCard";
import SectionHeader from "../../../../../components/ui/SectionHeader/SectionHeader";

import courses from "../../../../../data/courses";

const CourseList = () => {
  const { t } = useTranslation();

  return (
    <section className={styles.courseSection}>
      <div className={styles.courseContainer}>
        <SectionHeader
          badge={t("courses.list.badge")}
          title={t("courses.list.title")}
          highlight={t("courses.list.highlight")}
          description={t("courses.list.description")}
        />

        <div className={styles.courseGrid}>
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseList;
