import styles from "./Button.module.css";

const Button = ({
  children,
  variant = "primary",
  type = "button",
  onClick,
  disabled,
  className = "",
  ...rest
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${styles.button}
        ${variant === "primary" ? styles.primaryButton : styles.secondaryButton}
        ${className}
      `}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;