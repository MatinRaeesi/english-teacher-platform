import { useEffect, useState } from "react";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import Card from "../../../components/ui/Card/Card";
import Badge from "../../../components/ui/Badge/Badge";
import Avatar from "../../../components/ui/Avatar/Avatar";
import Input from "../../../components/ui/Input/Input";
import Button from "../../../components/ui/Button/Button";
import Pagination from "../../../components/ui/Pagination/Pagination";
import EmptyState from "../../../components/ui/EmptyState/EmptyState";
import useAuth from "../../../hooks/useAuth";
import { getUsers, updateUserStatus } from "../../../services/userService";
import styles from "./Users.module.css";

import {
  FiSearch,
  FiUsers,
  FiUser,
  FiAward,
  FiShield,
  FiCheckCircle,
  FiPauseCircle,
  FiUserX,
  FiUserCheck,
  FiMail,
  FiCalendar,
} from "react-icons/fi";

const PAGE_SIZE = 4;

const roleTabs = [
  { value: "all", label: "همه", icon: <FiUsers /> },
  { value: "student", label: "دانشجو", icon: <FiUser /> },
  { value: "teacher", label: "استاد", icon: <FiAward /> },
  { value: "admin", label: "ادمین", icon: <FiShield /> },
];

const roleBadgeInfo = {
  student: { label: "دانشجو", variant: "gray", icon: <FiUser /> },
  teacher: { label: "استاد", variant: "purple", icon: <FiAward /> },
  admin: { label: "ادمین", variant: "primary", icon: <FiShield /> },
};

export default function Users() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await getUsers(user.token);
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    loadUsers();
  }, [user.token]);

  const filtered = users.filter((u) => {
    const matchesSearch =
      u.fullName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const roleCounts = {
    all: users.length,
    student: users.filter((u) => u.role === "student").length,
    teacher: users.filter((u) => u.role === "teacher").length,
    admin: users.filter((u) => u.role === "admin").length,
  };

  const toggleStatus = async (id) => {
    try {
      const updated = await updateUserStatus(id, user.token);
      setUsers(users.map((u) => (u._id === id ? updated : u)));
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
    <div className={styles.usersPage}>
      <PageHeader
        title="مدیریت کاربران"
        subtitle="مشاهده و مدیریت دانشجویان و اساتید پلتفرم"
      />

      {error && <p className={styles.errorMsg}>{error}</p>}

      <Card className={styles.filtersCard}>
        <div className={styles.searchWrap}>
          <FiSearch className={styles.searchIcon} />
          <Input
            placeholder="جستجو بر اساس نام یا ایمیل..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className={styles.roleSwitcher}>
          {roleTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              className={`${styles.roleTab} ${
                roleFilter === tab.value ? styles.roleTabActive : ""
              }`}
              onClick={() => {
                setRoleFilter(tab.value);
                setPage(1);
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
              <span className={styles.roleTabCount}>{roleCounts[tab.value]}</span>
            </button>
          ))}
        </div>
      </Card>

      {paginated.length === 0 ? (
        <EmptyState
          title="کاربری یافت نشد"
          description="فیلترها یا عبارت جستجو را تغییر دهید"
        />
      ) : (
        <Card className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>کاربر</th>
                <th>
                  <FiMail /> ایمیل
                </th>
                <th>نقش</th>
                <th>وضعیت</th>
                <th>
                  <FiCalendar /> تاریخ عضویت
                </th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((u) => {
                const roleInfo = roleBadgeInfo[u.role] || roleBadgeInfo.student;
                const isActive = u.status === "active";

                return (
                  <tr key={u._id}>
                    <td>
                      <div className={styles.userCell}>
                        <Avatar src={u.avatarUrl} name={u.fullName} size="sm" />
                        <span>{u.fullName}</span>
                      </div>
                    </td>
                    <td className={styles.emailCell}>{u.email}</td>
                    <td>
                      <Badge variant={roleInfo.variant}>
                        <span className={styles.badgeIcon}>{roleInfo.icon}</span>
                        {roleInfo.label}
                      </Badge>
                    </td>
                    <td>
                      <span
                        className={`${styles.statusPill} ${
                          isActive ? styles.statusActive : styles.statusSuspended
                        }`}
                      >
                        {isActive ? <FiCheckCircle /> : <FiPauseCircle />}
                        {isActive ? "فعال" : "معلق"}
                      </span>
                    </td>
                    <td className={styles.dateCell}>
                      {new Date(u.createdAt).toLocaleDateString("fa-IR")}
                    </td>
                    <td>
                      {u.role !== "admin" && (
                        <Button
                          variant="secondary"
                          onClick={() => toggleStatus(u._id)}
                        >
                          {isActive ? <FiUserX /> : <FiUserCheck />}
                          {isActive ? "تعلیق" : "فعال‌سازی"}
                        </Button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      )}

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}