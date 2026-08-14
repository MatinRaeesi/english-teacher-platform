import styles from "./Input.module.css";

const Input = ({ label, error, icon, className = "", ...props }) => {
  return (
    <div className={`${styles.inputGroup} ${className}`}>
      {label && <label className={styles.inputLabel}>{label}</label>}

      <div className={styles.inputWrapper}>
        {icon && <span className={styles.inputIcon}>{icon}</span>}

        <input
          className={`${styles.input} ${error ? styles.errorInput : ""}`}
          {...props}
        />
      </div>

      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};

export default Input;
