import { useTranslation } from "react-i18next";
import styles from "./Testimonials.module.css";

import { FiStar } from "react-icons/fi";

const Testimonials = () => {
  const { t } = useTranslation();

  const testimonials = [
    { key: "sara", avatar: "https://i.pravatar.cc/150?img=12" },
    { key: "amir", avatar: "https://i.pravatar.cc/150?img=32" },
    { key: "negin", avatar: "https://i.pravatar.cc/150?img=45" },
  ];

  return (
    <section className={styles.testimonialsSection}>
      <div className={styles.testimonialsContainer}>
        <div className={styles.testimonialsHeader}>
          <span className={styles.testimonialsBadge}>
            {t("home.testimonials.badge")}
          </span>

          <h2 className={styles.testimonialsTitle}>
            {t("home.testimonials.titleLine1")}
            <span> {t("home.testimonials.titleLine2")}</span>
          </h2>
        </div>

        <div className={styles.testimonialsGrid}>
          {testimonials.map((item) => (
            <div className={styles.testimonialCard} key={item.key}>
              <div className={styles.testimonialStars}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <FiStar key={i} />
                ))}
              </div>

              <p className={styles.testimonialText}>
                {t(`home.testimonials.items.${item.key}.text`)}
              </p>

              <div className={styles.testimonialUser}>
                <img src={item.avatar} alt="Student" className={styles.testimonialAvatar} />
                <div>
                  <strong>{t(`home.testimonials.items.${item.key}.name`)}</strong>
                  <span>{t(`home.testimonials.items.${item.key}.role`)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;