import { useState } from "react";
import styles from "./Settings.module.css";

import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import Button from "../../../components/ui/Button/Button";
import Modal from "../../../components/ui/Modal/Modal";

import useAuth from "../../../hooks/useAuth";
import { changePassword, suspendAccount, deleteAccount } from "../../../services/authService";

import {
  FiLock,
  FiEye,
  FiEyeOff,
  FiAlertTriangle,
  FiPauseCircle,
  FiTrash2,
  FiCheckCircle,
  FiXCircle,
} from "react-icons/fi";

const Settings = () => {
  const { user, logout } = useAuth();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSavingPassword, setIsSavingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [isSuspendModalOpen, setIsSuspendModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isSuspending, setIsSuspending] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [dangerError, setDangerError] = useState("");

  const handleChangePassword = async () => {
    setPasswordError("");
    setPasswordSuccess("");

    if (newPassword !== confirmPassword) {
      setPasswordError("رمز عبور جدید و تکرار آن یکسان نیستند");
      return;
    }

    setIsSavingPassword(true);
    try {
      await changePassword({ currentPassword, newPassword }, user.token);
      setPasswordSuccess("رمز عبور با موفقیت تغییر کرد");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setPasswordError(err.message);
    } finally {
      setIsSavingPassword(false);
    }
  };

  const handleSuspend = async () => {
    setDangerError("");
    setIsSuspending(true);
    try {
      await suspendAccount(user.token);
      logout();
      window.location.href = "/login";
    } catch (err) {
      setDangerError(err.message);
      setIsSuspending(false);
    }
  };

  const handleDelete = async () => {
    setDangerError("");
    if (!deletePassword) {
      setDangerError("برای حذف حساب، رمز عبور را وارد کنید");
      return;
    }
    setIsDeleting(true);
    try {
      await deleteAccount(deletePassword, user.token);
      logout();
      window.location.href = "/login";
    } catch (err) {
      setDangerError(err.message);
      setIsDeleting(false);
    }
  };

  return (
    <section className={styles.settings}>
      <PageHeader
        title="تنظیمات"
        subtitle="تنظیمات حساب کاربری خود را مدیریت کنید."
      />

      <div className={styles.card}>
        {/* بخش تغییر رمز عبور */}
        <div className={styles.group}>
          <div className={styles.groupHeader}>
            <span className={`${styles.iconWrap} ${styles.iconPrimary}`}>
              <FiLock />
            </span>
            <h3>تغییر رمز عبور</h3>
          </div>

          {passwordError && (
            <p className={styles.errorMsg}>
              <FiXCircle /> {passwordError}
            </p>
          )}
          {passwordSuccess && (
            <p className={styles.successMsg}>
              <FiCheckCircle /> {passwordSuccess}
            </p>
          )}

          <div className={styles.inputField}>
            <input
              type={showCurrent ? "text" : "password"}
              placeholder="رمز عبور فعلی"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
            <button
              type="button"
              className={styles.eyeToggle}
              onClick={() => setShowCurrent((v) => !v)}
              aria-label="نمایش رمز عبور فعلی"
            >
              {showCurrent ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          <div className={styles.inputField}>
            <input
              type={showNew ? "text" : "password"}
              placeholder="رمز عبور جدید"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <button
              type="button"
              className={styles.eyeToggle}
              onClick={() => setShowNew((v) => !v)}
              aria-label="نمایش رمز عبور جدید"
            >
              {showNew ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          <div className={styles.inputField}>
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="تکرار رمز عبور جدید"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button
              type="button"
              className={styles.eyeToggle}
              onClick={() => setShowConfirm((v) => !v)}
              aria-label="نمایش تکرار رمز عبور"
            >
              {showConfirm ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          <Button onClick={handleChangePassword} disabled={isSavingPassword}>
            {isSavingPassword ? "در حال ذخیره..." : "ذخیره تغییرات"}
          </Button>
        </div>

        {/* بخش منطقه خطر */}
        <div className={`${styles.group} ${styles.dangerGroup}`}>
          <div className={styles.groupHeader}>
            <span className={`${styles.iconWrap} ${styles.iconDanger}`}>
              <FiAlertTriangle />
            </span>
            <h3>منطقه‌ی خطر</h3>
          </div>

          {dangerError && (
            <p className={styles.errorMsg}>
              <FiXCircle /> {dangerError}
            </p>
          )}

          <div className={styles.dangerActions}>
            <div className={styles.dangerRow}>
              <div className={styles.dangerInfo}>
                <span className={`${styles.iconWrap} ${styles.iconWarning}`}>
                  <FiPauseCircle />
                </span>
                <div>
                  <strong>تعلیق ۵ روزه‌ی حساب</strong>
                  <p>حساب شما موقتاً غیرفعال می‌شود و بعد از ۵ روز خودکار برمی‌گردد.</p>
                </div>
              </div>
              <Button variant="danger" onClick={() => setIsSuspendModalOpen(true)}>
                تعلیق حساب
              </Button>
            </div>

            <div className={styles.dangerRow}>
              <div className={styles.dangerInfo}>
                <span className={`${styles.iconWrap} ${styles.iconDanger}`}>
                  <FiTrash2 />
                </span>
                <div>
                  <strong>حذف دائم حساب</strong>
                  <p>این عملیات غیرقابل بازگشت است و تمام اطلاعات شما حذف می‌شود.</p>
                </div>
              </div>
              <Button variant="danger" onClick={() => setIsDeleteModalOpen(true)}>
                حذف حساب
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isSuspendModalOpen}
        onClose={() => setIsSuspendModalOpen(false)}
        title="تعلیق حساب"
      >
        <p className={styles.modalText}>
          حساب شما به مدت ۵ روز غیرفعال می‌شود و پس از آن به‌طور خودکار
          فعال خواهد شد. ادمین نیز می‌تواند زودتر تعلیق را بردارد.
        </p>
        <div className={styles.modalActions}>
          <Button variant="secondary" onClick={() => setIsSuspendModalOpen(false)}>
            انصراف
          </Button>
          <Button variant="danger" onClick={handleSuspend} disabled={isSuspending}>
            {isSuspending ? "در حال تعلیق..." : "بله، تعلیق کن"}
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="حذف دائم حساب"
      >
        <p className={styles.modalText}>
          <strong>هشدار:</strong> این عملیات غیرقابل بازگشت است. حساب شما
          و اطلاعات آن (به‌جز پیام‌ها و تکالیف ارسالی) برای همیشه حذف می‌شود.
        </p>
        <div className={styles.inputField}>
          <input
            type="password"
            placeholder="برای تأیید، رمز عبور خود را وارد کنید"
            value={deletePassword}
            onChange={(e) => setDeletePassword(e.target.value)}
          />
        </div>
        <div className={styles.modalActions}>
          <Button variant="secondary" onClick={() => setIsDeleteModalOpen(false)}>
            انصراف
          </Button>
          <Button variant="danger" onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? "در حال حذف..." : "بله، برای همیشه حذف کن"}
          </Button>
        </div>
      </Modal>
    </section>
  );
};

export default Settings;