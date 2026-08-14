import { useState } from "react";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import Card from "../../../components/ui/Card/Card";
import Input from "../../../components/ui/Input/Input";
import Button from "../../../components/ui/Button/Button";

import {
  FiLock,
  FiMail,
  FiMessageSquare,
  FiBookOpen,
  FiCheckCircle,
  FiAlertCircle,
  FiLogOut,
  FiShieldOff,
  FiKey,
  FiBell,
} from "react-icons/fi";

import useAuth from "../../../hooks/useAuth";
import {
  changePassword,
  updatePreferences,
  logoutAllDevices,
  deactivateAccount,
} from "../../../services/authService";

import styles from "./Settings.module.css";

export default function Settings() {
  const { user, logout } = useAuth();

  // --- تغییر رمز عبور ---
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [isSavingPassword, setIsSavingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSaved, setPasswordSaved] = useState(false);

  const handlePasswordChange = (field) => (e) => {
    setPasswords({ ...passwords, [field]: e.target.value });
    setPasswordSaved(false);
    setPasswordError("");
  };

  const handleSavePassword = async () => {
    setPasswordError("");
    if (passwords.newPassword !== passwords.confirmPassword) {
      setPasswordError("رمز عبور جدید و تکرار آن یکسان نیستند");
      return;
    }
    setIsSavingPassword(true);
    try {
      await changePassword(
        { currentPassword: passwords.currentPassword, newPassword: passwords.newPassword },
        user.token
      );
      setPasswordSaved(true);
      setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setTimeout(() => setPasswordSaved(false), 2500);
    } catch (err) {
      setPasswordError(err.message);
    } finally {
      setIsSavingPassword(false);
    }
  };

  // --- اعلان‌ها ---
  const [preferences, setPreferences] = useState({
    emailNotifications: user?.preferences?.emailNotifications ?? true,
    smsNotifications: user?.preferences?.smsNotifications ?? true,
    newsletter: user?.preferences?.newsletter ?? false,
  });
  const [isSavingPrefs, setIsSavingPrefs] = useState(false);
  const [prefsSaved, setPrefsSaved] = useState(false);
  const [prefsError, setPrefsError] = useState("");

  const handleToggle = (field) => () => {
    setPreferences({ ...preferences, [field]: !preferences[field] });
    setPrefsSaved(false);
  };

  const handleSavePreferences = async () => {
    setIsSavingPrefs(true);
    setPrefsError("");
    try {
      const { preferences: updated } = await updatePreferences(preferences, user.token);
      setPreferences(updated);

      const stored = JSON.parse(localStorage.getItem("user"));
      localStorage.setItem("user", JSON.stringify({ ...stored, preferences: updated }));

      setPrefsSaved(true);
      setTimeout(() => setPrefsSaved(false), 2500);
    } catch (err) {
      setPrefsError(err.message);
    } finally {
      setIsSavingPrefs(false);
    }
  };

  // --- خروج از همه‌ی دستگاه‌ها ---
  const [isLoggingOutAll, setIsLoggingOutAll] = useState(false);
  const [logoutAllError, setLogoutAllError] = useState("");
  const [logoutAllDone, setLogoutAllDone] = useState(false);

  const handleLogoutAll = async () => {
    setIsLoggingOutAll(true);
    setLogoutAllError("");
    try {
      const { token: newToken } = await logoutAllDevices(user.token);

      const stored = JSON.parse(localStorage.getItem("user"));
      localStorage.setItem("user", JSON.stringify({ ...stored, token: newToken }));

      setLogoutAllDone(true);
      setTimeout(() => setLogoutAllDone(false), 2500);
    } catch (err) {
      setLogoutAllError(err.message);
    } finally {
      setIsLoggingOutAll(false);
    }
  };

  // --- غیرفعال‌سازی حساب ---
  const [deactivatePassword, setDeactivatePassword] = useState("");
  const [isDeactivating, setIsDeactivating] = useState(false);
  const [deactivateError, setDeactivateError] = useState("");
  const [showDeactivateConfirm, setShowDeactivateConfirm] = useState(false);

  const handleDeactivate = async () => {
    setDeactivateError("");
    setIsDeactivating(true);
    try {
      await deactivateAccount(deactivatePassword, user.token);
      logout();
    } catch (err) {
      setDeactivateError(err.message);
    } finally {
      setIsDeactivating(false);
    }
  };

  return (
    <div className={styles.settingsPage}>
      <PageHeader
        title="تنظیمات"
        subtitle="مدیریت حساب کاربری و امنیت پنل استاد"
      />

      {/* تغییر رمز عبور */}
      <Card className={styles.sectionCard}>
        <h3 className={styles.sectionTitle}>
          <span className={`${styles.titleIcon} ${styles.iconPurple}`}>
            <FiKey />
          </span>
          تغییر رمز عبور
        </h3>

        <div className={styles.formGrid}>
          <Input
            label="رمز عبور فعلی"
            type="password"
            value={passwords.currentPassword}
            onChange={handlePasswordChange("currentPassword")}
          />
          <Input
            label="رمز عبور جدید"
            type="password"
            value={passwords.newPassword}
            onChange={handlePasswordChange("newPassword")}
          />
          <Input
            label="تکرار رمز عبور جدید"
            type="password"
            value={passwords.confirmPassword}
            onChange={handlePasswordChange("confirmPassword")}
          />
        </div>

        {passwordError && (
          <p className={styles.errorMsg}>
            <FiAlertCircle />
            {passwordError}
          </p>
        )}

        <div className={styles.actions}>
          {passwordSaved && (
            <span className={styles.savedMsg}>
              <FiCheckCircle />
              رمز عبور تغییر کرد
            </span>
          )}
          <Button variant="primary" onClick={handleSavePassword} disabled={isSavingPassword}>
            {isSavingPassword ? "در حال ذخیره..." : "به‌روزرسانی رمز عبور"}
          </Button>
        </div>
      </Card>

      {/* اعلان‌ها */}
      <Card className={styles.sectionCard}>
        <h3 className={styles.sectionTitle}>
          <span className={`${styles.titleIcon} ${styles.iconBlue}`}>
            <FiBell />
          </span>
          اعلان‌ها
        </h3>

        <div className={styles.prefsGrid}>
          <label className={styles.toggleRow}>
            <div className={styles.toggleLabel}>
              <span className={`${styles.rowIcon} ${styles.iconGreen}`}>
                <FiMail />
              </span>
              اعلان از طریق ایمیل
            </div>
            <input
              type="checkbox"
              checked={preferences.emailNotifications}
              onChange={handleToggle("emailNotifications")}
            />
          </label>

          <label className={styles.toggleRow}>
            <div className={styles.toggleLabel}>
              <span className={`${styles.rowIcon} ${styles.iconOrange}`}>
                <FiMessageSquare />
              </span>
              اعلان از طریق پیامک
            </div>
            <input
              type="checkbox"
              checked={preferences.smsNotifications}
              onChange={handleToggle("smsNotifications")}
            />
          </label>

          <label className={styles.toggleRow}>
            <div className={styles.toggleLabel}>
              <span className={`${styles.rowIcon} ${styles.iconPink}`}>
                <FiBookOpen />
              </span>
              خبرنامه آموزشی
            </div>
            <input
              type="checkbox"
              checked={preferences.newsletter}
              onChange={handleToggle("newsletter")}
            />
          </label>
        </div>

        {prefsError && (
          <p className={styles.errorMsg}>
            <FiAlertCircle />
            {prefsError}
          </p>
        )}

        <div className={styles.actions}>
          {prefsSaved && (
            <span className={styles.savedMsg}>
              <FiCheckCircle />
              تنظیمات ذخیره شد
            </span>
          )}
          <Button variant="primary" onClick={handleSavePreferences} disabled={isSavingPrefs}>
            {isSavingPrefs ? "در حال ذخیره..." : "ذخیره تنظیمات"}
          </Button>
        </div>
      </Card>

      {/* امنیت */}
      <Card className={styles.sectionCard}>
        <h3 className={styles.sectionTitle}>
          <span className={`${styles.titleIcon} ${styles.iconGreen}`}>
            <FiLogOut />
          </span>
          خروج از همه‌ی دستگاه‌ها
        </h3>

        <p className={styles.helperText}>
          اگه با دستگاه دیگه‌ای هم لاگین کردی و می‌خوای فقط همین دستگاه فعال بمونه، از این گزینه استفاده کن.
        </p>

        {logoutAllError && (
          <p className={styles.errorMsg}>
            <FiAlertCircle />
            {logoutAllError}
          </p>
        )}

        <div className={styles.actions}>
          {logoutAllDone && (
            <span className={styles.savedMsg}>
              <FiCheckCircle />
              از سایر دستگاه‌ها خارج شدید
            </span>
          )}
          <Button variant="secondary" onClick={handleLogoutAll} disabled={isLoggingOutAll}>
            {isLoggingOutAll ? "در حال خروج..." : "خروج از همه‌ی دستگاه‌ها"}
          </Button>
        </div>
      </Card>

      {/* غیرفعال‌سازی حساب — منطقه‌ی خطر */}
      <Card className={`${styles.sectionCard} ${styles.dangerCard}`}>
        <h3 className={styles.sectionTitle}>
          <span className={`${styles.titleIcon} ${styles.iconRed}`}>
            <FiShieldOff />
          </span>
          غیرفعال‌سازی حساب
        </h3>

        <p className={styles.dangerText}>
          با غیرفعال‌سازی حساب، دیگه نمی‌تونی وارد پنل بشی تا وقتی که از طریق پشتیبانی دوباره فعالش کنی. این کار قابل بازگشت فوری نیست.
        </p>

        {!showDeactivateConfirm ? (
          <Button variant="secondary" onClick={() => setShowDeactivateConfirm(true)}>
            غیرفعال‌سازی حساب
          </Button>
        ) : (
          <div className={styles.deactivateBox}>
            <Input
              label="رمز عبور خود را برای تأیید وارد کنید"
              type="password"
              value={deactivatePassword}
              onChange={(e) => setDeactivatePassword(e.target.value)}
            />

            {deactivateError && (
              <p className={styles.errorMsg}>
                <FiAlertCircle />
                {deactivateError}
              </p>
            )}

            <div className={styles.deactivateActions}>
              <Button
                variant="secondary"
                onClick={() => {
                  setShowDeactivateConfirm(false);
                  setDeactivatePassword("");
                  setDeactivateError("");
                }}
              >
                انصراف
              </Button>
              <button
                className={styles.confirmDeactivateBtn}
                onClick={handleDeactivate}
                disabled={isDeactivating || !deactivatePassword}
              >
                <FiLock />
                {isDeactivating ? "در حال غیرفعال‌سازی..." : "تأیید و غیرفعال‌سازی"}
              </button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}