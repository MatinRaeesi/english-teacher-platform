import { useEffect, useState } from "react";
import styles from "./Assignments.module.css";

import {
  FiFileText,
  FiBookOpen,
  FiCalendar,
  FiClock,
  FiCheckCircle,
  FiAward,
  FiLock,
  FiUpload,
  FiSend,
  FiX,
  FiPaperclip,
} from "react-icons/fi";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";

import useAuth from "../../../hooks/useAuth";
import { getAssignments, submitAssignment } from "../../../services/assignmentService";

const statusMeta = {
  pending: { label: "در انتظار ارسال", icon: <FiClock />, className: "statusPending" },
  completed: { label: "ارسال شده", icon: <FiCheckCircle />, className: "statusCompleted" },
  graded: { label: "نمره‌دهی شده", icon: <FiAward />, className: "statusGraded" },
};

const Assignments = () => {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [openSubmitId, setOpenSubmitId] = useState(null);
  const [textAnswer, setTextAnswer] = useState("");
  const [file, setFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const loadAssignments = async () => {
    try {
      const data = await getAssignments(user.token);
      setAssignments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAssignments();
  }, [user.token]);

  const openSubmitForm = (id) => {
    setOpenSubmitId(id === openSubmitId ? null : id);
    setTextAnswer("");
    setFile(null);
    setSubmitError("");
  };

  const handleSubmit = async (id) => {
    if (!textAnswer.trim() && !file) {
      setSubmitError("متن یا فایل تحویل را وارد کنید");
      return;
    }
    setIsSubmitting(true);
    setSubmitError("");
    try {
      await submitAssignment(id, { textAnswer, file }, user.token);
      setOpenSubmitId(null);
      loadAssignments();
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <p className={styles.loadingMsg}>در حال بارگذاری...</p>;

  return (
    <div className={styles.assignments}>
      <section className={styles.header}>
        <div className={styles.headerIcon}>
          <FiFileText />
        </div>
        <div>
          <h1>تکالیف</h1>
          <p>تکالیف دوره‌های خود را مدیریت و پیگیری کن.</p>
        </div>
      </section>

      {error && <p className={styles.errorMsg}>{error}</p>}

      {assignments.length === 0 ? (
        <EmptyState
          icon={<FiFileText />}
          title="تکلیفی یافت نشد"
          description="فعلاً تکلیفی برای دوره‌های شما ثبت نشده است"
        />
      ) : (
        <div className={styles.list}>
          {assignments.map((item) => {
            const status = statusMeta[item.status] || statusMeta.pending;
            return (
              <div className={styles.card} key={item._id}>
                <div className={styles.cardTop}>
                  <div className={styles.icon}>
                    <FiFileText />
                  </div>

                  <div className={styles.info}>
                    <h3>{item.title}</h3>
                    <div className={styles.metaRow}>
                      <span className={styles.metaItem}>
                        <FiBookOpen />
                        {item.course?.title}
                      </span>
                      <span className={styles.metaItem}>
                        <FiCalendar />
                        {new Date(item.dueDate).toLocaleDateString("fa-IR")}
                      </span>
                    </div>
                  </div>

                  <div className={`${styles.statusBadge} ${styles[status.className]}`}>
                    {status.icon}
                    {status.label}
                    {item.status === "graded" && item.grade != null && (
                      <span className={styles.gradeValue}>{item.grade}</span>
                    )}
                  </div>
                </div>

                {item.isClosed ? (
                  <p className={styles.closedMsg}>
                    <FiLock />
                    این تکلیف بسته شده و امکان ارسال ندارد
                  </p>
                ) : (
                  <div className={styles.submitSection}>
                    <button
                      className={styles.toggleSubmitBtn}
                      onClick={() => openSubmitForm(item._id)}
                    >
                      {openSubmitId === item._id ? <FiX /> : <FiUpload />}
                      {openSubmitId === item._id
                        ? "بستن فرم ارسال"
                        : item.status === "pending"
                        ? "ارسال تکلیف"
                        : "ویرایش ارسال"}
                    </button>

                    {openSubmitId === item._id && (
                      <div className={styles.submitForm}>
                        <textarea
                          className={styles.textInput}
                          placeholder="پاسخ متنی خود را بنویسید (اختیاری)..."
                          rows={3}
                          value={textAnswer}
                          onChange={(e) => setTextAnswer(e.target.value)}
                        />

                        <label className={styles.fileInputLabel}>
                          <FiPaperclip />
                          {file ? file.name : "افزودن فایل (عکس، صوت، ویدیو یا متن — اختیاری)"}
                          <input
                            type="file"
                            accept="image/*,audio/*,video/*,.txt,.pdf,.doc,.docx"
                            hidden
                            onChange={(e) => setFile(e.target.files?.[0] || null)}
                          />
                        </label>

                        {submitError && <p className={styles.submitError}>{submitError}</p>}

                        <button
                          className={styles.sendBtn}
                          onClick={() => handleSubmit(item._id)}
                          disabled={isSubmitting}
                        >
                          <FiSend />
                          {isSubmitting ? "در حال ارسال..." : "ارسال تکلیف"}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Assignments;