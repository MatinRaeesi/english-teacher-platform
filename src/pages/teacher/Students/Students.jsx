import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import Card from "../../../components/ui/Card/Card";
import Avatar from "../../../components/ui/Avatar/Avatar";
import Input from "../../../components/ui/Input/Input";
import Button from "../../../components/ui/Button/Button";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";
import Pagination from "../../../components/ui/Pagination/Pagination";
import AddStudentModal from "../../../components/dashboard/AddStudentModal/AddStudentModal";
import { FiUserPlus } from "react-icons/fi";
import useAuth from "../../../hooks/useAuth";
import { getMyStudents } from "../../../services/userService";
import styles from "./Students.module.css";

const PAGE_SIZE = 4;

export default function Students() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);

  const loadStudents = async () => {
    try {
      const data = await getMyStudents(user.token);
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, [user.token]);

  const filtered = students.filter(
    (s) =>
      s.fullName.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleMessage = (student) => {
    navigate("/teacher/messages", { state: { participantId: student._id } });
  };

  if (isLoading) return <p className={styles.loadingMsg}>در حال بارگذاری...</p>;

  return (
    <div className={styles.studentsPage}>
      <PageHeader
        title="دانشجویان من"
        subtitle="مشاهده وضعیت و پیشرفت دانشجویان در دوره‌های شما"
        actionLabel="افزودن دانشجو"
        onAction={() => setIsAddOpen(true)}
      />

      {error && <p className={styles.errorMsg}>{error}</p>}

      <Card className={styles.filtersCard}>
        <Input
          placeholder="جستجو بر اساس نام یا ایمیل..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </Card>

      {paginated.length === 0 ? (
        <EmptyState
          icon={<FiUserPlus />}
          title="دانشجویی یافت نشد"
          description="فیلترها را تغییر دهید یا یک دانشجوی جدید اضافه کنید"
        />
      ) : (
        <Card className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>دانشجو</th>
                <th>ایمیل</th>
                <th>تاریخ عضویت</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((s) => (
                <tr key={s._id}>
                  <td>
                    <div className={styles.studentCell}>
                      <Avatar src={s.avatarUrl} name={s.fullName} size="sm" />
                      <span className={styles.studentName}>{s.fullName}</span>
                    </div>
                  </td>
                  <td data-label="ایمیل">{s.email}</td>
                  <td data-label="تاریخ عضویت">
                    {new Date(s.createdAt).toLocaleDateString("fa-IR")}
                  </td>
                  <td className={styles.actionsCell}>
                    <Button variant="secondary" onClick={() => handleMessage(s)}>
                      ارسال پیام
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />

      <AddStudentModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onCreated={loadStudents}
      />
    </div>
  );
}