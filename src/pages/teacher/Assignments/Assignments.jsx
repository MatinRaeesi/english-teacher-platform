import { useEffect, useState } from "react";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import Card from "../../../components/ui/Card/Card";
import Badge from "../../../components/ui/Badge/Badge";
import Select from "../../../components/ui/Select/Select";
import Button from "../../../components/ui/Button/Button";
import Modal from "../../../components/ui/Modal/Modal";
import Input from "../../../components/ui/Input/Input";
import TextArea from "../../../components/ui/TextArea/TextArea";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";

import {
  FiUser,
  FiUsers,
  FiFileText,
  FiArchive,
  FiSearch,
  FiCalendar,
  FiEye,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import useAuth from "../../../hooks/useAuth";
import { getCourses } from "../../../services/courseService";
import {
  getAssignments,
  createAssignment,
  getArchivedAssignments,
} from "../../../services/assignmentService";

import styles from "./Assignments.module.css";

const levelOptions = [
  { value: "", label: "همه سطوح" },
  { value: "Starter", label: "Starter" },
  { value: "Elementary", label: "Elementary" },
  { value: "Pre intermediate", label: "Pre intermediate" },
  { value: "Intermediate", label: "Intermediate  " },
  { value: "Upper intermediate", label: "Upper intermediate" },
  { value: "Advanced", label: "Advanced" },
  { value: "Free discussion", label: "Free discussion" },
  { value: "Kids", label: "Kids" },
  { value: "Teens", label: "Teens" },
];

const levelColors = {
  Beginner: "green",
  Intermediate: "orange",
  Advanced: "primary",
};

export default function Assignments() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [assignments, setAssignments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [levelFilter, setLevelFilter] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    course: "",
    dueDate: "",
    description: "",
    level: "",
    assignTarget: "all",
    assignedTo: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [showArchived, setShowArchived] = useState(false);
  const [archived, setArchived] = useState([]);
  const [archiveSearch, setArchiveSearch] = useState("");
  const [isArchiveLoading, setIsArchiveLoading] = useState(false);

  const loadData = async () => {
    try {
      const [assignmentsData, coursesData] = await Promise.all([
        getAssignments(user.token),
        getCourses(user.token),
      ]);
      setAssignments(assignmentsData);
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

  const filtered = assignments.filter(
    (a) => !levelFilter || a.level === levelFilter,
  );

  const selectedCourse = courses.find((c) => c._id === form.course);

  const handleCreate = async () => {
    if (!form.title || !form.course || !form.dueDate) return;
    setIsSubmitting(true);
    setError("");
    try {
      await createAssignment(
        {
          title: form.title,
          course: form.course,
          dueDate: form.dueDate,
          description: form.description,
          level: form.level || undefined,
          assignedTo: form.assignTarget === "specific" ? form.assignedTo : null,
        },
        user.token,
      );
      setForm({
        title: "",
        course: "",
        dueDate: "",
        description: "",
        level: "",
        assignTarget: "all",
        assignedTo: "",
      });
      setIsModalOpen(false);
      loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const loadArchived = async (search) => {
    setIsArchiveLoading(true);
    try {
      const data = await getArchivedAssignments(user.token, search);
      setArchived(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsArchiveLoading(false);
    }
  };

  const openArchived = () => {
    setShowArchived(true);
    loadArchived();
  };

  return (
    <div className={styles.assignmentsPage}>
      <PageHeader
        title="تکالیف"
        subtitle="مدیریت تکالیف دوره‌های شما"
        actionLabel="تکلیف جدید"
        onAction={() => setIsModalOpen(true)}
      />

      {error && <p className={styles.errorMsg}>{error}</p>}

      <div className={styles.filtersRow}>
        <Select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
          options={levelOptions}
        />

        <button className={styles.archiveButton} onClick={openArchived}>
          <FiArchive />
          تکالیف بایگانی‌شده
        </button>
      </div>

      {isLoading ? (
        <p className={styles.loadingMsg}>در حال بارگذاری...</p>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<FiFileText />}
          title="تکلیفی یافت نشد"
          description="فیلتر سطح را تغییر دهید یا تکلیف جدید بسازید"
        />
      ) : (
        <div className={styles.assignmentsGrid}>
          {filtered.map((a) => (
            <Card key={a._id} className={styles.assignmentCard}>
              <div className={styles.cardHeader}>
                <div
                  className={`${styles.targetIcon} ${
                    a.assignedTo ? styles.personal : styles.general
                  }`}
                >
                  {a.assignedTo ? <FiUser /> : <FiUsers />}
                </div>

                {a.level && (
                  <Badge className={styles[levelColors[a.level]]}>
                    {a.level}
                  </Badge>
                )}
              </div>

              <h3 className={styles.title}>{a.title}</h3>
              <p className={styles.course}>{a.course}</p>

              {a.assignedTo && (
                <p className={styles.assignedTo}>
                  <FiUser />
                  اختصاصی برای: {a.assignedTo}
                </p>
              )}

              <p className={styles.due}>
                <FiCalendar />
                مهلت: {new Date(a.dueDate).toLocaleDateString("fa-IR")}
              </p>

              <p className={styles.submissions}>
                {a.submissions} از {a.total} ارسال شده
              </p>

              <button
                className={styles.viewSubmissionsBtn}
                onClick={() =>
                  navigate(`/teacher/assignments/${a._id}/submissions`)
                }
              >
                <FiEye />
                مشاهده تکالیف ارسالی
              </button>
            </Card>
          ))}
        </div>
      )}

      {/* Modal ساخت تکلیف */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="ایجاد تکلیف جدید"
      >
        <div className={styles.modalForm}>
          <Input
            label="عنوان تکلیف"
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

          <div className={styles.field}>
            <label>سطح (اختیاری — پیش‌فرض از سطح دوره)</label>
            <Select
              value={form.level}
              onChange={(e) => setForm({ ...form, level: e.target.value })}
              options={[
                { value: "", label: "پیش‌فرض دوره" },
                { value: "Starter", label: "Starter" },
                { value: "Elementary", label: "Elementary" },
                { value: "Pre intermediate", label: "Pre intermediate" },
                { value: "Intermediate  ", label: "Intermediate  " },
                { value: "Upper intermediate", label: "Upper intermediate" },
                { value: "Advanced", label: "Advanced" },
                { value: "Free discussion", label: "Free discussion" },
                { value: "Kids", label: "Kids" },
                { value: "Teens", label: "Teens" },
              ]}
            />
          </div>

          <div className={styles.field}>
            <label>مخاطب تکلیف</label>
            <div className={styles.targetToggle}>
              <button
                type="button"
                className={
                  form.assignTarget === "all" ? styles.targetActive : ""
                }
                onClick={() =>
                  setForm({ ...form, assignTarget: "all", assignedTo: "" })
                }
              >
                <FiUsers />
                همه دانشجویان دوره
              </button>
              <button
                type="button"
                className={
                  form.assignTarget === "specific" ? styles.targetActive : ""
                }
                onClick={() => setForm({ ...form, assignTarget: "specific" })}
              >
                <FiUser />
                دانشجوی خاص
              </button>
            </div>
          </div>

          {form.assignTarget === "specific" && (
            <div className={styles.field}>
              <label>انتخاب دانشجو</label>
              <Select
                value={form.assignedTo}
                onChange={(e) =>
                  setForm({ ...form, assignedTo: e.target.value })
                }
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

          <Input
            label="مهلت ارسال"
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          />

          <TextArea
            label="توضیحات"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={4}
          />

          {error && <p className={styles.errorMsg}>{error}</p>}

          <div className={styles.modalActions}>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              انصراف
            </Button>
            <Button
              variant="primary"
              onClick={handleCreate}
              disabled={isSubmitting}
            >
              {isSubmitting ? "در حال ایجاد..." : "ایجاد تکلیف"}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Modal تکالیف بایگانی‌شده */}
      <Modal
        isOpen={showArchived}
        onClose={() => setShowArchived(false)}
        title="تکالیف بایگانی‌شده"
      >
        <div className={styles.archiveSearchRow}>
          <FiSearch className={styles.archiveSearchIcon} />
          <input
            className={styles.archiveSearchInput}
            placeholder="جستجو بر اساس عنوان..."
            value={archiveSearch}
            onChange={(e) => {
              setArchiveSearch(e.target.value);
              loadArchived(e.target.value);
            }}
          />
        </div>

        {isArchiveLoading ? (
          <p className={styles.loadingMsg}>در حال جستجو...</p>
        ) : archived.length === 0 ? (
          <EmptyState
            icon={<FiArchive />}
            title="چیزی یافت نشد"
            description="هیچ تکلیف بایگانی‌شده‌ای با این عبارت پیدا نشد"
          />
        ) : (
          <div className={styles.archiveList}>
            {archived.map((a) => (
              <div key={a._id} className={styles.archiveItem}>
                <div
                  className={`${styles.targetIcon} ${
                    a.assignedTo ? styles.personal : styles.general
                  }`}
                >
                  {a.assignedTo ? <FiUser /> : <FiUsers />}
                </div>

                <div className={styles.archiveInfo}>
                  <h4>{a.title}</h4>
                  <span>{a.course}</span>
                  <span>
                    مهلت اصلی: {new Date(a.dueDate).toLocaleDateString("fa-IR")}
                  </span>
                </div>

                {a.level && (
                  <Badge className={styles[levelColors[a.level]]}>
                    {a.level}
                  </Badge>
                )}
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}
