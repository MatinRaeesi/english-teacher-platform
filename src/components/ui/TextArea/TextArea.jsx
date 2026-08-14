import styles from "./TextArea.module.css";

const TextArea = ({ label, error, className = "", ...props }) => {
  return (
    <div className={`${styles.textAreaGroup} ${className}`}>
      {label && <label className={styles.textAreaLabel}>{label}</label>}

      <textarea
        className={`${styles.textArea} ${error ? styles.errorTextArea : ""}`}
        {...props}
      />

      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};

export default TextArea;
