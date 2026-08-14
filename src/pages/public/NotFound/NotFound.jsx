import { Link } from "react-router-dom";
import { FiBookOpen, FiHome } from "react-icons/fi";
import { TbLanguageOff } from "react-icons/tb";
import Button from "../../../components/ui/Button/Button";
import styles from "./NotFound.module.css";
import Reveal from "../../../components/ui/Reveal/Reveal";

export default function NotFound() {
  return (
    <Reveal>
      <div className={styles.notFoundPage}>
        <div className={styles.floatingIcons}>
          <span className={`${styles.floatIcon} ${styles.icon1}`}>A</span>
          <span className={`${styles.floatIcon} ${styles.icon2}`}>B</span>
          <span className={`${styles.floatIcon} ${styles.icon3}`}>?</span>
          <span className={`${styles.floatIcon} ${styles.icon4}`}>C</span>
          <span className={`${styles.floatIcon} ${styles.icon5}`}>!</span>
        </div>

        <div className={styles.searchIconWrapper}>
          <TbLanguageOff className={styles.searchIcon} />
          <FiBookOpen className={styles.bookIcon} />
        </div>

        <h1 className={styles.code}>404</h1>
        <h2 className={styles.title}>Oops! This Page Is Lost in Translation</h2>
        <p className={styles.description}>
          به نظر می‌رسه این صفحه رو هیچ‌جا پیدا نکردیم — انگار توی دیکشنری هم
          نیست! بیا با هم برگردیم به کلاس درس.
        </p>

        <Link to="/">
          <Button variant="primary" className={styles.homeBtn}>
            <FiHome />
            بازگشت به صفحه اصلی
          </Button>
        </Link>
      </div>
    </Reveal>
  );
}
