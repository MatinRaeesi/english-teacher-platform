import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiBookOpen, FiArrowLeft, FiUser } from "react-icons/fi";

import styles from "./Resources.module.css";
import SectionHeader from "../../../components/ui/SectionHeader/SectionHeader";
import resourceService from "../../../services/resourceService";
import Reveal from "../../../components/ui/Reveal/Reveal";
import SEO from "../../../components/SEO/SEO";

const BACKEND_URL =
  import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000";

const Resources = () => {
  const { t, i18n } = useTranslation();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await resourceService.getResources();
        setResources(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const isEn = i18n.language === "en";

  return (
    <>
      <SEO
        title="منابع آموزشی | English Teacher"
        description="کتاب‌ها و منابع آموزشی معرفی‌شده برای یادگیری زبان انگلیسی"
        keywords="منابع آموزش زبان, کتاب زبان انگلیسی, معرفی کتاب انگلیسی"
      />
      
    <Reveal>
      <section className={styles.resourcesSection}>
        <div className={styles.resourcesContainer}>
          <SectionHeader
            badge={t("resourcesPage.badge")}
            title={t("resourcesPage.title")}
            highlight={t("resourcesPage.highlight")}
            description={t("resourcesPage.description")}
          />

          {loading && (
            <p className={styles.status}>{t("resourcesPage.loading")}</p>
          )}

          {!loading && resources.length === 0 && (
            <div className={styles.emptyState}>
              <FiBookOpen className={styles.emptyIcon} />
              <p className={styles.status}>{t("resourcesPage.empty")}</p>
            </div>
          )}

          <div className={styles.grid}>
            {resources.map((item, index) => (
              <Link
                key={item._id}
                to={`/resources/${item.slug}`}
                className={styles.card}
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <div className={styles.imageWrapper}>
                  {item.image ? (
                    <img
                      src={`${BACKEND_URL}${item.image}`}
                      alt={item.title}
                      className={styles.image}
                      loading="lazy"
                    />
                  ) : (
                    <div className={styles.imagePlaceholder}>
                      <FiBookOpen />
                    </div>
                  )}

                  <span className={styles.badge}>
                    <FiBookOpen />
                  </span>
                </div>

                <div className={styles.content}>
                  <h3>{isEn ? item.titleEn || item.title : item.title}</h3>
                  <p>
                    {isEn
                      ? item.shortDescriptionEn || item.shortDescription
                      : item.shortDescription}
                  </p>

                  <div className={styles.cardFooter}>
                    {item.createdBy?.fullName && (
                      <span className={styles.author}>
                        <FiUser />
                        {item.createdBy.fullName}
                      </span>
                    )}

                    <span className={styles.readMore}>
                      {t("resourcesPage.readMore")}
                      <FiArrowLeft className={styles.readMoreIcon} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Reveal>
    </>
  );
};

export default Resources;
