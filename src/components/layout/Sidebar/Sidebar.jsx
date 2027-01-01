import { useEffect } from "react";
import { NavLink } from "react-router-dom";

import {
  FiHome,
  FiMessageCircle,
  FiBookOpen,
  FiFileText,
  FiSettings,
  FiLogOut,
  FiUsers,
  FiUpload,
  FiUser,
  FiCalendar,
  FiFolder,
  FiX,
} from "react-icons/fi";

import useAuth from "../../../hooks/useAuth";

import styles from "./Sidebar.module.css";

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();

  // وقتی منوی موبایل باز است، صفحه‌ی پشت آن اسکرول نشود
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const studentItems = [
    { title: "داشبورد", path: "/student/dashboard", icon: <FiHome /> },
    { title: "دوره های من", path: "/student/courses", icon: <FiBookOpen /> },
    { title: "تکالیف", path: "/student/assignments", icon: <FiFileText /> },
    { title: "پیام ها", path: "/student/messages", icon: <FiMessageCircle /> },
    { title: "فایل ها", path: "/student/files", icon: <FiFolder /> },
    { title: "تقویم", path: "/student/calendar", icon: <FiCalendar /> },
    { title: "پروفایل", path: "/student/profile", icon: <FiUser /> },
    { title: "تنظیمات", path: "/student/settings", icon: <FiSettings /> },
  ];

  const teacherItems = [
    { title: "داشبورد", path: "/teacher/dashboard", icon: <FiHome /> },
    { title: "دانشجویان", path: "/teacher/students", icon: <FiUsers /> },
    { title: "دوره های من", path: "/teacher/courses", icon: <FiBookOpen /> },
    { title: "برنامه کلاس‌ها", path: "/teacher/schedule", icon: <FiCalendar /> },
    { title: "تکالیف", path: "/teacher/assignments", icon: <FiFileText /> },
    { title: "پیام ها", path: "/teacher/messages", icon: <FiMessageCircle /> },
    { title: "فایل ها", path: "/teacher/uploads", icon: <FiUpload /> },
    { title: "منابع", path: "/teacher/resources", icon: <FiUpload /> },
    { title: "پروفایل", path: "/teacher/profile", icon: <FiUser /> },
    { title: "تنظیمات", path: "/teacher/settings", icon: <FiSettings /> },
  ];

  const adminItems = [
    { title: "داشبورد", path: "/admin/dashboard", icon: <FiHome /> },
    { title: "کاربران", path: "/admin/users", icon: <FiUsers /> },
    { title: "دوره ها", path: "/admin/courses", icon: <FiBookOpen /> },
    { title: "فایل ها", path: "/admin/files", icon: <FiFolder /> },
    { title: "منابع", path: "/admin/resources", icon: <FiFolder /> },
    { title: "گزارش ها", path: "/admin/reports", icon: <FiFileText /> },
    { title: "تنظیمات", path: "/admin/settings", icon: <FiSettings /> },
  ];

  const itemsByRole = {
    student: studentItems,
    teacher: teacherItems,
    admin: adminItems,
  };

  const items = itemsByRole[user?.role] || studentItems;

  const brandTitle = {
    student: "دانشجو",
    teacher: "استاد",
    admin: "ادمین",
  }[user?.role] || "کاربر";

  return (
    <>
      {isOpen && <div className={styles.overlay} onClick={onClose} />}

      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
        <div className={styles.topRow}>
          <div className={styles.brand}>
            <h1>{user?.fullName || brandTitle}</h1>
            <p>پنل آموزشی زبان</p>
          </div>

          <button className={styles.closeBtn} onClick={onClose}>
            <FiX />
          </button>
        </div>

        <nav className={styles.menu}>
          {items.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                isActive ? `${styles.item} ${styles.active}` : styles.item
              }
            >
              <span>{item.icon}</span>
              {item.title}
            </NavLink>
          ))}
        </nav>

        <button className={styles.logout} onClick={logout}>
          <FiLogOut />
          خروج
        </button>
      </aside>
    </>
  );
};

export default Sidebar;