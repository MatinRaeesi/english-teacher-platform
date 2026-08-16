import SEO from "../../../components/SEO/SEO"

import { useTranslation } from "react-i18next";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiMessageSquare,
  FiArrowLeft,
} from "react-icons/fi";
import { FaInstagram, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import Card from "../../../components/ui/Card/Card";
import useSettings from "../../../hooks/useSettings";
import styles from "./Contact.module.css";
import Reveal from "../../../components/ui/Reveal/Reveal";

const socialIcons = {
  instagram: <FaInstagram />,
  telegram: <FaTelegramPlane />,
  whatsapp: <FaWhatsapp />,
};

const socialClassNames = {
  instagram: "instagram",
  telegram: "telegram",
  whatsapp: "whatsapp",
};

const infoItems = [
  { key: "address", icon: <FiMapPin />, className: "orange" },
  { key: "phone", icon: <FiPhone />, className: "green" },
  { key: "email", icon: <FiMail />, className: "primary" },
  { key: "workingHours", icon: <FiClock />, className: "purple" },
];

export default function Contact() {
  const { t } = useTranslation();
  const { settings } = useSettings();
  const contactInfo = settings?.contactInfo || {};
  const socialLinks = settings?.socialLinks || [];

  return (
    <>  
    <SEO
        title="English Teacher | تماس با استاد ریحانه ناهیدیان"
        description="روش‌های ارتباط با استاد ریحانه ناهیدیان و ثبت‌نام در دوره‌های زبان انگلیسی"
        keywords="مسیرهای ارتباط با استاد زبان، ثبت‌نام در دوره‎های انگلیسی"
      />

    <Reveal>
      <div className={styles.contactPage}>
        <section className={styles.hero}>
          <span className={styles.badge}>
            <FiMessageSquare />
            {t("contact.hero.badge")}
          </span>
          <h1>{t("contact.hero.title")}</h1>
          <p>{t("contact.hero.description")}</p>
        </section>

        <div className={styles.grid}>
          <Card className={styles.quickContactCard}>
            <h3 className={styles.cardTitle}>
              <FiMessageSquare />
              {t("contact.quickContact.title")}
            </h3>

            {socialLinks.length === 0 ? (
              <p className={styles.noSocial}>
                {t("contact.quickContact.noSocial")}
              </p>
            ) : (
              <div className={styles.quickContactList}>
                {socialLinks.map((link) => {
                  const icon = socialIcons[link.platform];
                  if (!icon) return null;
                  return (
                    <a
                      key={link.platform}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`${styles.quickContactRow} ${styles[socialClassNames[link.platform]]}`}
                    >
                      <span className={styles.quickContactIcon}>{icon}</span>
                      <div className={styles.quickContactText}>
                        <span className={styles.quickContactLabel}>
                          {t(
                            `contact.quickContact.social.${link.platform}.label`,
                          )}
                        </span>
                        <span className={styles.quickContactHint}>
                          {t(
                            `contact.quickContact.social.${link.platform}.hint`,
                          )}
                        </span>
                      </div>
                      <FiArrowLeft className={styles.quickContactArrow} />
                    </a>
                  );
                })}
              </div>
            )}
          </Card>

          <div className={styles.sideColumn}>
            <Card className={styles.infoCard}>
              <h3 className={styles.cardTitle}>{t("contact.info.title")}</h3>

              <div className={styles.infoList}>
                {infoItems.map((item) => {
                  const value = contactInfo[item.key];
                  if (!value) return null;
                  return (
                    <div key={item.key} className={styles.infoRow}>
                      <span
                        className={`${styles.infoIcon} ${styles[item.className]}`}
                      >
                        {item.icon}
                      </span>
                      <div>
                        <span className={styles.infoLabel}>
                          {t(`contact.info.${item.key}`)}
                        </span>
                        <span className={styles.infoValue}>{value}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Reveal>
    </>
  );
}
