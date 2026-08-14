import Button from "../../ui/Button/Button";
import styles from "./PageHeader.module.css";

const PageHeader = ({ title, subtitle, actionLabel, onAction, children }) => {
  return (
    <div className={styles.header}>
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>

      {(actionLabel || children) && (
        <div className={styles.actions}>
          {actionLabel && (
            <Button variant="primary" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
          {children}
        </div>
      )}
    </div>
  );
};

export default PageHeader;