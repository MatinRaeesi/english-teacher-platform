import { useEffect, useState } from "react";
import PageHeader from "../../../components/dashboard/PageHeader/PageHeader";
import Card from "../../../components/ui/Card/Card";
import Input from "../../../components/ui/Input/Input";
import Select from "../../../components/ui/Select/Select";
import Button from "../../../components/ui/Button/Button";
import {
  FiTool,
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiPlus,
  FiTrash2,
  FiLock,
  FiAlertTriangle,
  FiGlobe,
} from "react-icons/fi";
import useAuth from "../../../hooks/useAuth";
import useSettings from "../../../hooks/useSettings";
import { updateSettings } from "../../../services/settingsService";
import styles from "./Settings.module.css";
import { changePassword } from "../../../services/authService";

const socialPlatforms = [
  { value: "instagram", label: "اینستاگرام" },
  { value: "telegram", label: "تلگرام" },
  { value: "whatsapp", label: "واتساپ" },
  { value: "linkedin", label: "لینکدین" },
  { value: "twitter", label: "توییتر (X)" },
];

export default function Settings() {
  const { user } = useAuth();
  const { settings, refreshSettings } = useSettings();

  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [contactInfo, setContactInfo] = useState({
    email: "",
    phone: "",
    address: "",
    workingHours: "",
  });
  const [socialLinks, setSocialLinks] = useState([]);
  const [contactSaved, setContactSaved] = useState(false);
  const [maintenanceSaved, setMaintenanceSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (settings) {
      setMaintenanceMode(settings.maintenanceMode);
      setContactInfo(settings.contactInfo || {});
      setSocialLinks(settings.socialLinks || []);
    }
  }, [settings]);

  const handleToggleMaintenance = async () => {
    const newValue = !maintenanceMode;
    setMaintenanceMode(newValue);
    try {
      await updateSettings({ maintenanceMode: newValue }, user.token);
      await refreshSettings();
      setMaintenanceSaved(true);
      setTimeout(() => setMaintenanceSaved(false), 2500);
    } catch (err) {
      setError(err.message);
      setMaintenanceMode(!newValue);
    }
  };

  const handleContactChange = (field) => (e) => {
    setContactInfo({ ...contactInfo, [field]: e.target.value });
    setContactSaved(false);
  };

  const handleAddSocialLink = () => {
    setSocialLinks([...socialLinks, { platform: "instagram", url: "" }]);
  };

  const handleSocialLinkChange = (index, field, value) => {
    const updated = [...socialLinks];
    updated[index] = { ...updated[index], [field]: value };
    setSocialLinks(updated);
  };

  const handleRemoveSocialLink = (index) => {
    setSocialLinks(socialLinks.filter((_, i) => i !== index));
  };

  const handleSaveContact = async () => {
    setError("");
    try {
      await updateSettings({ contactInfo, socialLinks }, user.token);
      await refreshSettings();
      setContactSaved(true);
      setTimeout(() => setContactSaved(false), 2500);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className={styles.settingsPage}>
      <PageHeader
        title="تنظیمات پلتفرم"
        subtitle="مدیریت وضعیت سایت، اطلاعات تماس و حساب ادمین"
      />

      {error && <p className={styles.errorMsg}>{error}</p>}

      <Card className={`${styles.sectionCard} ${maintenanceMode ? styles.dangerCard : ""}`}>
        <h3 className={styles.sectionTitle}>
          <span className={`${styles.titleIcon} ${styles.iconOrange}`}>
            <FiTool />
          </span>
          حالت تعمیر و نگهداری
        </h3>

        <div className={styles.toggleRow}>
          <div className={styles.toggleLabel}>
            <FiAlertTriangle />
            <span>
              با فعال‌سازی این گزینه، کل سایت برای همه‌ی کاربران (به‌جز ادمین)
              غیرقابل دسترسی می‌شود و صفحه‌ی «در حال تعمیر» نمایش داده می‌شود.
            </span>
          </div>
          <label className={styles.switch}>
            <input
              type="checkbox"
              checked={maintenanceMode}
              onChange={handleToggleMaintenance}
            />
            <span className={styles.slider} />
          </label>
        </div>

        {maintenanceSaved && (
          <span className={styles.savedMsg}>وضعیت ذخیره شد ✓</span>
        )}
      </Card>

      <Card className={styles.sectionCard}>
        <h3 className={styles.sectionTitle}>
          <span className={`${styles.titleIcon} ${styles.iconPrimary}`}>
            <FiPhone />
          </span>
          اطلاعات تماس و فوتر
        </h3>
        <p className={styles.sectionHint}>
          این اطلاعات به‌صورت خودکار در صفحه‌ی «تماس با ما» و فوتر سایت
          نمایش داده می‌شود.
        </p>

        <div className={styles.formGrid}>
          <Input
            label="ایمیل پشتیبانی"
            type="email"
            icon={<FiMail />}
            value={contactInfo.email}
            onChange={handleContactChange("email")}
          />
          <Input
            label="شماره تماس"
            icon={<FiPhone />}
            value={contactInfo.phone}
            onChange={handleContactChange("phone")}
          />
          <Input
            label="آدرس"
            icon={<FiMapPin />}
            value={contactInfo.address}
            onChange={handleContactChange("address")}
          />
          <Input
            label="ساعات کاری"
            icon={<FiClock />}
            value={contactInfo.workingHours}
            onChange={handleContactChange("workingHours")}
          />
        </div>

        <div className={styles.socialSection}>
          <div className={styles.socialHeader}>
            <span>
              <FiGlobe /> شبکه‌های اجتماعی
            </span>
            <button className={styles.addLinkBtn} onClick={handleAddSocialLink}>
              <FiPlus />
              افزودن لینک
            </button>
          </div>

          {socialLinks.map((link, index) => (
            <div key={index} className={styles.socialRow}>
              <Select
                value={link.platform}
                onChange={(e) => handleSocialLinkChange(index, "platform", e.target.value)}
                options={socialPlatforms}
              />
              <Input
                placeholder="https://..."
                value={link.url}
                onChange={(e) => handleSocialLinkChange(index, "url", e.target.value)}
              />
              <button
                className={styles.removeLinkBtn}
                onClick={() => handleRemoveSocialLink(index)}
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>

        <div className={styles.actions}>
          {contactSaved && <span className={styles.savedMsg}>ذخیره شد ✓</span>}
          <Button variant="primary" onClick={handleSaveContact}>
            ذخیره اطلاعات تماس
          </Button>
        </div>
      </Card>

      <ChangePasswordCard />
    </div>
  );
}

function ChangePasswordCard() {
  const { user } = useAuth();
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field) => (e) => {
    setPasswords({ ...passwords, [field]: e.target.value });
    setError("");
  };

  const handleSave = async () => {
    if (!passwords.newPassword || passwords.newPassword !== passwords.confirmPassword) {
      setError("رمز عبور جدید و تکرار آن یکسان نیستند");
      return;
    }
    setIsSubmitting(true);
    setError("");
    try {
      await changePassword(
        { currentPassword: passwords.currentPassword, newPassword: passwords.newPassword },
        user.token
      );
      setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className={styles.sectionCard}>
      <h3 className={styles.sectionTitle}>
        <span className={`${styles.titleIcon} ${styles.iconPurple}`}>
          <FiLock />
        </span>
        تغییر رمز عبور
      </h3>
      <div className={styles.formGrid}>
        <Input
          label="رمز عبور فعلی"
          type="password"
          value={passwords.currentPassword}
          onChange={handleChange("currentPassword")}
        />
        <Input
          label="رمز عبور جدید"
          type="password"
          value={passwords.newPassword}
          onChange={handleChange("newPassword")}
        />
        <Input
          label="تکرار رمز عبور جدید"
          type="password"
          value={passwords.confirmPassword}
          onChange={handleChange("confirmPassword")}
        />
      </div>
      {error && <p className={styles.errorMsg}>{error}</p>}
      <div className={styles.actions}>
        {saved && <span className={styles.savedMsg}>رمز عبور تغییر کرد ✓</span>}
        <Button variant="primary" onClick={handleSave} disabled={isSubmitting}>
          {isSubmitting ? "در حال ذخیره..." : "به‌روزرسانی رمز عبور"}
        </Button>
      </div>
    </Card>
  );
}