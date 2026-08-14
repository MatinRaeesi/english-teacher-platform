import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";
import { FiFileText, FiUser, FiPaperclip, FiArrowRight } from "react-icons/fi";

import useAuth from "../../../hooks/useAuth";
import { getAssignmentSubmissions } from "../../../services/assignmentService";

import styles from "./Submissions.module.css";

const BACKEND_URL = import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000";

export default function Submissions() {
  const { id } = useParams();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const result = await getAssignmentSubmissions(id, user.token);
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [id, user.token]);

  if (isLoading) return <p className={styles.loadingMsg}>در حال بارگذاری...</p>;
  if (error) return <p className={styles.errorMsg}>{error}</p>;

  return (
    <div className={styles.page}>
      <Link to="/teacher/assignments" className={styles.backLink}>
        <FiArrowRight />
        بازگشت به تکالیف
      </Link>

      <PageHeader
        title={data.title}
        subtitle={`مهلت ارسال: ${new Date(data.dueDate).toLocaleDateString("fa-IR")}`}
      />

      {data.submissions.length === 0 ? (
        <EmptyState
          icon={<FiFileText />}
          title="هنوز ارسالی ثبت نشده"
          description="وقتی دانشجویی این تکلیف را ارسال کند، اینجا نمایش داده می‌شود"
        />
      ) : (
        <div className={styles.list}>
          {data.submissions.map((s, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.studentName}>
                  <FiUser />
                  {s.student}
                </span>
                <span className={styles.date}>
                  {new Date(s.submittedAt).toLocaleDateString("fa-IR")}
                </span>
              </div>

              {s.textAnswer && <p className={styles.textAnswer}>{s.textAnswer}</p>}

              {s.fileUrl && (
                <a
                  href={`${BACKEND_URL}${s.fileUrl}`}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.fileLink}
                >
                  <FiPaperclip />
                  مشاهده فایل ارسالی
                </a>
              )}

              {s.grade != null && (
                <p className={styles.grade}>نمره: {s.grade}</p>
              )}
              {s.feedback && <p className={styles.feedback}>فیدبک: {s.feedback}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}