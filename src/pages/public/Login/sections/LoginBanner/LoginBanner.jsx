import styles from "./LoginBanner.module.css";

const LoginBanner = () => {
  return (
    <section className={styles.loginBanner}>
      <div className={styles.bannerGlow}></div>

      <div className={styles.bannerContent}>
        <span className={styles.bannerBadge}>
          English Learning Platform
        </span>

        <h2 className={styles.bannerTitle}>
          خوش اومدی 👋
          <span> دوباره یادگیری رو شروع کن</span>
        </h2>

        <p className={styles.bannerDescription}>
          به پنل اختصاصی خودت وارد شو، تمرین‌هات رو ارسال کن، فایل‌های آموزشی
          رو دریافت کن و مستقیماً با استاد در ارتباط باش.
        </p>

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