import styles from "./Loader.module.css";

const Loader = ({ fullPage = false }) => {
  return (
    <div className={fullPage ? styles.fullPage : styles.inline}>
      <div className={styles.bookLoader}>
        <span className={`${styles.letter} ${styles.letterA}`}>A</span>
        <span className={`${styles.letter} ${styles.letterB}`}>B</span>
        <span className={`${styles.letter} ${styles.letterC}`}>C</span>
        <span className={`${styles.letter} ${styles.letterD}`}>D</span>

        <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
          <line x1="60" y1="12" x2="60" y2="78" stroke="var(--primary)" strokeWidth="2" />

          <path
            d="M60 14 C 40 10, 16 14, 8 20 L 8 72 C 16 66, 40 62, 60 66 Z"
            fill="var(--white)"
            stroke="var(--primary)"
            strokeWidth="2.5"
          />
          <path
            d="M60 14 C 80 10, 104 14, 112 20 L 112 72 C 104 66, 80 62, 60 66 Z"
            fill="var(--white)"
            stroke="var(--primary)"
            strokeWidth="2.5"
          />

          <line className={`${styles.line} ${styles.lineL1}`} x1="16" y1="28" x2="46" y2="25" stroke="#c4b5fd" strokeWidth="2.2" />
          <line className={`${styles.line} ${styles.lineL2}`} x1="16" y1="38" x2="44" y2="35" stroke="#c4b5fd" strokeWidth="2.2" />
          <line className={`${styles.line} ${styles.lineL3}`} x1="16" y1="48" x2="40" y2="45" stroke="#c4b5fd" strokeWidth="2.2" />

          <line className={`${styles.line} ${styles.lineR1}`} x1="74" y1="25" x2="104" y2="28" stroke="#c4b5fd" strokeWidth="2.2" />
          <line className={`${styles.line} ${styles.lineR2}`} x1="76" y1="35" x2="104" y2="38" stroke="#c4b5fd" strokeWidth="2.2" />
          <line className={`${styles.line} ${styles.lineR3}`} x1="80" y1="45" x2="104" y2="48" stroke="#c4b5fd" strokeWidth="2.2" />
        </svg>
      </div>
    </div>
  );
};

export default Loader;