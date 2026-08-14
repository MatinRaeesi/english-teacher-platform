import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

import styles from "./ScrollProgress.module.css";

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      setProgress(percent);
      setVisible(scrollTop > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      className={`${styles.scrollButton} ${visible ? styles.visible : ""}`}
      onClick={scrollToTop}
      aria-label="بازگشت به بالای صفحه"
    >
      <svg className={styles.progressRing} viewBox="0 0 44 44">
        <circle className={styles.ringBg} cx="22" cy="22" r="19" />
        <circle
          className={styles.ringFill}
          cx="22"
          cy="22"
          r="19"
          style={{
            strokeDasharray: 119.4,
            strokeDashoffset: 119.4 - (progress / 100) * 119.4,
          }}
        />
      </svg>
      <FiArrowUp className={styles.icon} />
    </button>
  );
};

export default ScrollProgress;