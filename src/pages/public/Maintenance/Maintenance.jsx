import { FiTool, FiClock, FiRefreshCw, FiMail } from "react-icons/fi";
import { FaInstagram, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import useSettings from "../../../hooks/useSettings";
import styles from "./Maintenance.module.css";
import Reveal from "../../../components/ui/Reveal/Reveal";

const socialMeta = {
  instagram: {
    icon: <FaInstagram />,
    label: "اینستاگرام",
    className: "instagram",
  },
  telegram: {
    icon: <FaTelegramPlane />,
    label: "تلگرام",
    className: "telegram",
  },
  whatsapp: { icon: <FaWhatsapp />, label: "واتساپ", className: "whatsapp" },
};

export default function Maintenance() {
  const { settings } = useSettings();

  const socialLinks = (settings?.socialLinks || []).filter((link) =>
    ["instagram", "telegram", "whatsapp"].includes(link.platform),
  );

  return (
    <Reveal>
      <div className={styles.maintenancePage}>
        <div className={styles.floatingIcons}>
          <span className={`${styles.floatIcon} ${styles.icon1}`}>
            <FiTool />
          </span>
          <span className={`${styles.floatIcon} ${styles.icon2}`}>
            <FiClock />
          </span>
          <span className={`${styles.floatIcon} ${styles.icon3}`}>
            <FiRefreshCw />
          </span>
        </div>

        <div className={styles.content}>
          <div className={styles.iconWrap}>
            <FiTool />
          </div>

          <span className={styles.badge}>
            <FiClock />
            در حال انجام بروزرسانی
          </span>

          <h1>سایت موقتاً در دسترس نیست</h1>

          <p>
            تیم ما در حال انجام تعمیرات و بروزرسانی‌های فنی روی پلتفرم است تا
            تجربه‌ی بهتری براتون فراهم کنیم. این فرآیند معمولاً کوتاه‌مدت است؛
            لطفاً کمی بعد دوباره تلاش کنید. از صبر و همراهی‌تون سپاسگزاریم 🙏
          </p>

          {socialLinks.length > 0 && (
            <div className={styles.socialSection}>
              <span className={styles.socialTitle}>
                برای پیگیری وضعیت ما را دنبال کنید
              </span>
              <div className={styles.socialIcons}>
                {socialLinks.map((link) => {
                  const meta = socialMeta[link.platform];
                  if (!meta) return null;
                  return (
                    <a
                      key={link.platform}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`${styles.socialIcon} ${styles[meta.className]}`}
                      title={meta.label}
                    >
                      {meta.icon}
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {settings?.contactInfo?.email && (
            <a
              href={`mailto:${settings.contactInfo.email}`}
              className={styles.emailLink}
            >
              <FiMail />
              {settings.contactInfo.email}
            </a>
          )}

          <button
            className={styles.retryButton}
            onClick={() => window.location.reload()}
          >
            <FiRefreshCw />
            تلاش مجدد
          </button>
        </div>
      </div>
    </Reveal>
  );
}
