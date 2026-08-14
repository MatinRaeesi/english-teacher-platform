import styles from "./AuthLayout.module.css";

const AuthLayout = ({ banner, children }) => {
  return (
    <main className={styles.authPage}>
      <div className={styles.authContainer}>
        <div className={styles.authBanner}>
          {banner}
        </div>

        <div className={styles.authContent}>
          {children}
        </div>
      </div>
    </main>
  );
};

export default AuthLayout;