import { useTranslation } from "react-i18next";
import styles from "./LoginBanner.module.css";

const LoginBanner = () => {
  const { t } = useTranslation();

  return (
    <section className={styles.loginBanner}>
      <div className={styles.bannerGlow}></div>

      <div className={styles.bannerContent}>
        <span className={styles.bannerBadge}>{t("auth.login.banner.badge")}</span>

        <h2 className={styles.bannerTitle}>
          {t("auth.login.banner.title")}
          <span>{t("auth.login.banner.titleHighlight")}</span>
        </h2>

        <p className={styles.bannerDescription}>{t("auth.login.banner.description")}</p>

        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200"
          alt="Students"
          className={styles.bannerImage}
        />
      </div>
    </section>
  );
};

export default LoginBanner;