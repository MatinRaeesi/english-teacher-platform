import { useState } from "react";
import styles from "./Profile.module.css";

import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import Avatar from "../../../components/ui/Avatar/Avatar";
import Button from "../../../components/ui/Button/Button";

import useAuth from "../../../hooks/useAuth";
import { updateProfile } from "../../../services/authService";

import {
  FiUser,
  FiMail,
  FiPhone,
  FiAward,
  FiCamera,
  FiCheckCircle,
  FiAlertCircle,
  FiSave,
} from "react-icons/fi";

const BACKEND_URL = "http://localhost:5000";

const Profile = () => {
  const { user } = useAuth();
  const [fullName, setFullName] = useState(user.fullName || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [level] = useState(user.level || "");
  const [avatarFile, setAvatarFile] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const avatarPreview = avatarFile
  ? URL.createObjectURL(avatarFile)
  : user.avatarUrl
  ? `${BACKEND_URL}${user.avatarUrl}`
  : null;

  const handleAvatarChange = (e) => {
    if (e.target.files?.[0]) setAvatarFile(e.target.files[0]);
  };

  const handleSave = async () => {
    setIsSaving(true);
    setError("");
    setSuccess("");
    try {
      const formData = new FormData();
      formData.append("fullName", fullName);
      formData.append("phone", phone);
      if (avatarFile) formData.append("avatar", avatarFile);

      const updated = await updateProfile(formData, user.token);

      localStorage.setItem("user", JSON.stringify({ ...updated, token: user.token }));
      setSuccess("پروفایل با موفقیت بروزرسانی شد");
      setTimeout(() => window.location.reload(), 800);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className={styles.profile}>
      <PageHeader
        title="پروفایل"
        subtitle="اطلاعات حساب کاربری خود را مشاهده و ویرایش کنید."
      />

      <div className={styles.card}>
        <div className={styles.avatarSection}>
          <div className={styles.avatarWrapper}>
            <Avatar size="xxl" src={avatarPreview} name={fullName || user.fullName} alt="Profile" />
            <label className={styles.avatarOverlay}>
              <FiCamera />
              <input type="file" accept="image/*" hidden onChange={handleAvatarChange} />
            </label>
          </div>
          <span className={styles.avatarHint}>برای تغییر تصویر کلیک کنید</span>
        </div>

        <div className={styles.info}>
          {error && (
            <p className={styles.errorMsg}>
              <FiAlertCircle />
              {error}
            </p>
          )}
          {success && (
            <p className={styles.successMsg}>
              <FiCheckCircle />
              {success}
            </p>
          )}

          <div className={styles.field}>
            <label>
              <span className={`${styles.fieldIcon} ${styles.iconName}`}>
                <FiUser />
              </span>
              نام و نام خانوادگی
            </label>
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>

          <div className={styles.field}>
            <label>
              <span className={`${styles.fieldIcon} ${styles.iconEmail}`}>
                <FiMail />
              </span>
              ایمیل
            </label>
            <input value={user.email} readOnly />
          </div>

          <div className={styles.field}>
            <label>
              <span className={`${styles.fieldIcon} ${styles.iconPhone}`}>
                <FiPhone />
              </span>
              شماره موبایل
            </label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>

          <div className={styles.field}>
            <label>
              <span className={`${styles.fieldIcon} ${styles.iconLevel}`}>
                <FiAward />
              </span>
              سطح زبان
            </label>
            <input value={level || "تعیین نشده"} readOnly />
          </div>

          <Button variant="primary" onClick={handleSave} disabled={isSaving} className={styles.saveButton}>
            <FiSave />
            {isSaving ? "در حال ذخیره..." : "ذخیره تغییرات"}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Profile;