import { useState } from "react";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import Avatar from "../../../components/ui/Avatar/Avatar";
import Card from "../../../components/ui/Card/Card";
import Input from "../../../components/ui/Input/Input";
import TextArea from "../../../components/ui/TextArea/TextArea";
import Button from "../../../components/ui/Button/Button";

import {
  FiUser,
  FiMail,
  FiPhone,
  FiAward,
  FiEdit3,
  FiCamera,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

import useAuth from "../../../hooks/useAuth";
import { updateProfile } from "../../../services/authService";
import styles from "./Profile.module.css";

const BACKEND_URL = import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000";

export default function Profile() {
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    fullName: user?.fullName || "",
    phone: user?.phone || "",
    specialty: user?.specialty || "",
    bio: user?.bio || "",
  });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [isSaved, setIsSaved] = useState(false);

  const currentAvatar = avatarPreview
    ? avatarPreview
    : user?.avatarUrl
    ? `${BACKEND_URL}${user.avatarUrl}`
    : null;

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
    setIsSaved(false);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setError("");
    try {
      const data = new FormData();
      data.append("fullName", formData.fullName);
      data.append("phone", formData.phone);
      data.append("specialty", formData.specialty);
      data.append("bio", formData.bio);
      if (avatarFile) data.append("avatar", avatarFile);

      const updated = await updateProfile(data, user.token);

      const stored = JSON.parse(localStorage.getItem("user"));
      localStorage.setItem("user", JSON.stringify({ ...stored, ...updated, token: user.token }));

      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2500);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className={styles.profilePage}>
      <PageHeader
        title="پروفایل من"
        subtitle="اطلاعات نمایش داده شده به دانشجویان را ویرایش کنید"
      />

      <div className={styles.profileGrid}>
        <Card className={styles.avatarCard}>
          <div className={styles.avatarWrapper}>
            <Avatar src={currentAvatar} name={formData.fullName} size="xl" />
            <label className={styles.avatarOverlay}>
              <FiCamera />
              <input type="file" accept="image/*" hidden onChange={handleAvatarChange} />
            </label>
          </div>

          <h3 className={styles.name}>{formData.fullName}</h3>
          <p className={styles.role}>استاد</p>
          <span className={styles.avatarHint}>برای تغییر تصویر کلیک کنید</span>
        </Card>

        <Card className={styles.formCard}>
          <div className={styles.formGrid}>
            <div className={styles.field}>
              <label>
                <span className={`${styles.fieldIcon} ${styles.iconName}`}>
                  <FiUser />
                </span>
                نام و نام خانوادگی
              </label>
              <Input value={formData.fullName} onChange={handleChange("fullName")} />
            </div>

            <div className={styles.field}>
              <label>
                <span className={`${styles.fieldIcon} ${styles.iconEmail}`}>
                  <FiMail />
                </span>
                ایمیل
              </label>
              <Input value={user?.email || ""} readOnly />
            </div>

            <div className={styles.field}>
              <label>
                <span className={`${styles.fieldIcon} ${styles.iconPhone}`}>
                  <FiPhone />
                </span>
                شماره تماس
              </label>
              <Input value={formData.phone} onChange={handleChange("phone")} />
            </div>

            <div className={styles.field}>
              <label>
                <span className={`${styles.fieldIcon} ${styles.iconSpecialty}`}>
                  <FiAward />
                </span>
                حوزه تخصصی
              </label>
              <Input value={formData.specialty} onChange={handleChange("specialty")} />
            </div>
          </div>

          <div className={styles.field}>
            <label>
              <span className={`${styles.fieldIcon} ${styles.iconBio}`}>
                <FiEdit3 />
              </span>
              درباره من
            </label>
            <TextArea
              value={formData.bio}
              onChange={handleChange("bio")}
              placeholder="توضیح کوتاهی درباره سبک تدریس خود بنویسید..."
              rows={5}
            />
          </div>

          {error && (
            <p className={styles.errorMsg}>
              <FiAlertCircle />
              {error}
            </p>
          )}

          <div className={styles.actions}>
            {isSaved && (
              <span className={styles.savedMsg}>
                <FiCheckCircle />
                تغییرات ذخیره شد
              </span>
            )}
            <Button variant="primary" onClick={handleSave} disabled={isSaving}>
              {isSaving ? "در حال ذخیره..." : "ذخیره تغییرات"}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}