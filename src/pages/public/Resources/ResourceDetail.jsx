import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiBookOpen, FiArrowRight, FiEdit3, FiUser } from "react-icons/fi";
import Reveal from "../../../components/ui/Reveal/Reveal";

import SEO from "../../../components/SEO/SEO"

import styles from "./ResourceDetail.module.css";
import resourceService from "../../../services/resourceService";

const BACKEND_URL =
  import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000";

const ResourceDetail = () => {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setNotFound(false);
      try {
        const data = await resourceService.getResourceBySlug(slug);
        setResource(data);
      } catch (err) {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  const isEn = i18n.language === "en";

  if (loading) {
    return <p className={styles.status}>{t("resourcesPage.loading")}</p>;
  }

  if (notFound || !resource) {
    return <p className={styles.status}>{t("resourcesPage.notFound")}</p>;
  }

  const title = isEn ? resource.titleEn || resource.title : resource.title;
  const shortDescription = isEn
    ? resource.shortDescriptionEn || resource.shortDescription
    : resource.shortDescription;
  const bookDescription = isEn
    ? resource.bookDescriptionEn || resource.bookDescription
    : resource.bookDescription;
  const teachingMethod = isEn
    ? resource.teachingMethodEn || resource.teachingMethod
    : resource.teachingMethod;

  return (
    <>
    <SEO
        title={`${title} | منابع آموزشی`}
        description={shortDescription}
      />

    <Reveal>
      <article className={styles.detailSection}>
        <div className={styles.detailContainer}>
          <Link to="/resources" className={styles.backLink}>
            <span className={styles.backIcon}>
              <FiArrowRight />
            </span>
            {t("resourcesPage.back")}
          </Link>

          <div className={styles.imageWrapper}>
            {resource.image ? (
              <img
                src={`${BACKEND_URL}${resource.image}`}
                alt={title}
                className={styles.image}
              />
            ) : (
              <div className={styles.imagePlaceholder}>
                <FiBookOpen />
              </div>
            )}
          </div>

          <h1 className={styles.title}>{title}</h1>
          {resource.createdBy?.fullName && (
            <span className={styles.authorTag}>
              <FiUser />
              {resource.createdBy.fullName}
            </span>
          )}
          <p className={styles.shortDescription}>{shortDescription}</p>

          {bookDescription && (
            <div className={styles.block}>
              <h2>
                <span className={styles.blockIconWrapperBook}>
                  <FiBookOpen />
                </span>
                {t("resourcesPage.aboutBook")}
              </h2>
              <p>{bookDescription}</p>
            </div>
          )}

          {teachingMethod && (
            <div className={styles.block}>
              <h2>
                <span className={styles.blockIconWrapperMethod}>
                  <FiEdit3 />
                </span>
                {t("resourcesPage.teachingMethod")}
              </h2>
              <p>{teachingMethod}</p>
            </div>
          )}
        </div>
      </article>
    </Reveal>
    </>
  );
};

export default ResourceDetail;
