
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FiBookOpen,
  FiArrowRight,
  FiEdit3,
  FiUser,
  FiHeadphones,
} from "react-icons/fi";

import Reveal from "../../../components/ui/Reveal/Reveal";
import AudioPlayer from "../../../pages/public/AudioPlayer/AudioPlayer";
import SEO from "../../../components/SEO/SEO";
import resourceService from "../../../services/resourceService";

import styles from "./ResourceDetail.module.css";

const BACKEND_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/api\/?$/, "");

const ResourceDetail = () => {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();

  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadResource = async () => {
      try {
        setLoading(true);
        setNotFound(false);

        const data = await resourceService.getResourceBySlug(slug);

        if (isMounted) {
          setResource(data);
        }
      } catch (error) {
        if (isMounted) {
          setNotFound(true);
          setResource(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    if (slug) loadResource();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  const isEn = i18n.language.startsWith("en");

  if (loading) {
    return (
      <div className={styles.status}>
        {t("resourcesPage.loading")}
      </div>
    );
  }

  if (notFound || !resource) {
    return (
      <div className={styles.status}>
        {t("resourcesPage.notFound")}
      </div>
    );
  }

  const title = isEn
    ? resource.titleEn || resource.title
    : resource.title;

  const shortDescription = isEn
    ? resource.shortDescriptionEn || resource.shortDescription
    : resource.shortDescription;

  const bookDescription = isEn
    ? resource.bookDescriptionEn || resource.bookDescription
    : resource.bookDescription;

  const teachingMethod = isEn
    ? resource.teachingMethodEn || resource.teachingMethod
    : resource.teachingMethod;

  const audioFiles = Array.isArray(resource.audioFiles)
    ? resource.audioFiles
    : [];

  return (
    <>
      <SEO
        title={`${title} | منابع آموزشی`}
        description={shortDescription}
      />

      <Reveal>
        <main className={styles.detailSection}>
          <article className={styles.detailContainer}>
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

            <header className={styles.contentHeader}>
              <h1 className={styles.title}>{title}</h1>

              {resource.createdBy?.fullName && (
                <span className={styles.authorTag}>
                  <FiUser />
                  {resource.createdBy.fullName}
                </span>
              )}

              {shortDescription && (
                <p className={styles.shortDescription}>
                  {shortDescription}
                </p>
              )}
            </header>

            <div className={styles.contentBlocks}>
              {bookDescription && (
                <section className={styles.block}>
                  <h2>
                    <span className={styles.blockIconWrapperBook}>
                      <FiBookOpen />
                    </span>
                    {t("resourcesPage.aboutBook")}
                  </h2>

                  <p>{bookDescription}</p>
                </section>
              )}

              {teachingMethod && (
                <section className={styles.block}>
                  <h2>
                    <span className={styles.blockIconWrapperMethod}>
                      <FiEdit3 />
                    </span>
                    {t("resourcesPage.teachingMethod")}
                  </h2>

                  <p>{teachingMethod}</p>
                </section>
              )}
            </div>

            {audioFiles.length > 0 && (
              <section className={styles.audioSection}>
                <div className={styles.audioHeader}>
                  <div className={styles.audioHeadingIcon}>
                    <FiHeadphones />
                  </div>

                  <div>
                    <h2>
                      {isEn ? "Audio files" : "فایل‌های صوتی"}
                    </h2>
                    <p>
                      {isEn
                        ? "Listen to the audio files of this resource."
                        : "فایل‌های صوتی این منبع را در این قسمت گوش کنید."}
                    </p>
                  </div>

                  <span className={styles.audioCount}>
                    {audioFiles.length}
                    <span>{isEn ? " files" : " فایل"}</span>
                  </span>
                </div>

                <div className={styles.audioPlayerWrapper}>
                  <AudioPlayer audioFiles={audioFiles} />
                </div>
              </section>
            )}
          </article>
        </main>
      </Reveal>
    </>
  );
};

export default ResourceDetail;
