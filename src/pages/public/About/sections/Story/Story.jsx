import { useTranslation } from "react-i18next";
import styles from "./Story.module.css";

import {
  FiBookOpen,
  FiTarget,
  FiHeart,
} from "react-icons/fi";

const Story = () => {
  const { t } = useTranslation();

  const features = [
    { icon: <FiBookOpen />, label: t("about.story.features.practical") },
    { icon: <FiTarget />, label: t("about.story.features.plan") },
    { icon: <FiHeart />, label: t("about.story.features.support") },
  ];

  return (
    <section className={styles.storySection}>
      <div className={styles.storyContainer}>

        <div className={styles.storyContent}>

          <span className={styles.storyBadge}>
            {t("about.story.badge")}
          </span>

          <h2 className={styles.storyTitle}>
            {t("about.story.titleLine1")}
            <span> {t("about.story.titleLine2")}</span>
          </h2>

          <p className={styles.storyText}>
            {t("about.story.paragraph1")}
          </p>

          <p className={styles.storyText}>
            {t("about.story.paragraph2")}
          </p>

          <div className={styles.storyFeatures}>
            {features.map((feature) => (
              <div className={styles.storyFeature} key={feature.label}>
                {feature.icon}
                <span>{feature.label}</span>
              </div>
            ))}
          </div>

        </div>

        <div className={styles.storyImageWrapper}>
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200"
            alt="Story"
            className={styles.storyImage}
          />
        </div>

      </div>
    </section>
  );
};

export default Story;