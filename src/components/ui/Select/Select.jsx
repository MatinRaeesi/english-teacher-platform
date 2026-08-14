import styles from "./Select.module.css";

const Select = ({ label, options = [], error, className = "", ...props }) => {
  return (
    <div className={`${styles.selectGroup} ${className}`}>
      {label && <label className={styles.selectLabel}>{label}</label>}

      <select
        className={`${styles.select} ${error ? styles.errorSelect : ""}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};

export default Select;
