import { useState } from "react";
import { Link } from "react-router-dom";
import { FiBell, FiSun, FiMoon, FiExternalLink, FiMenu } from "react-icons/fi";
import useNotifications from "../../../hooks/useNotifications";
import useTheme from "../../../hooks/useTheme";
import useAuth from "../../../hooks/useAuth";
import Avatar from "../../ui/Avatar/Avatar";
import NotificationCard from "../../dashboard/NotificationCard/NotificationCard";
import styles from "./Topbar.module.css";

const roleLabels = {
  student: "دانشجو",
  teacher: "استاد",
  admin: "ادمین",
};

const Topbar = ({ onMenuClick }) => {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.topbar}>
      <button className={styles.menuButton} onClick={onMenuClick}>
        <FiMenu />
      </button>

      <div className={styles.userInfo}>
        <Avatar src={user?.avatarUrl} name={user?.fullName} size="sm" />
        <div className={styles.userText}>
          <span className={styles.userName}>{user?.fullName}</span>
          <span className={styles.userRole}>{roleLabels[user?.role] || ""}</span>
        </div>
      </div>

      <div className={styles.spacer} />

      <Link to="/" className={styles.backToSiteBtn}>
        <FiExternalLink />
        <span>بازگشت به سایت</span>
      </Link>

      <button className={styles.themeButton} onClick={toggleTheme}>
        {theme === "light" ? <FiMoon /> : <FiSun />}
      </button>

      <div className={styles.notificationWrapper}>
        <button
          className={styles.bellButton}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <FiBell />
          {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
        </button>

        {isOpen && (
          <div className={styles.dropdown}>
            <div className={styles.dropdownHeader}>
              <span>اعلان‌ها</span>
              {unreadCount > 0 && (
                <button className={styles.markAllBtn} onClick={markAllAsRead}>
                  علامت‌گذاری همه به‌عنوان خوانده‌شده
                </button>
              )}
            </div>

            <div className={styles.dropdownList}>
              {notifications.length === 0 ? (
                <p className={styles.empty}>اعلانی وجود ندارد</p>
              ) : (
                notifications.map((n) => (
                  <NotificationCard
                    key={n._id}
                    notification={n}
                    onClick={() => markAsRead(n._id)}
                  />
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Topbar;