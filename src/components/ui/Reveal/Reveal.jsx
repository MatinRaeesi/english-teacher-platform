import useScrollReveal from "../../../hooks/useScrollReveal";
import styles from "./Reveal.module.css";

const Reveal = ({ children, direction = "up", delay = 0, className = "" }) => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${styles[direction]} ${isVisible ? styles.visible : ""} ${className}`}
      style={{ transitionDelay: isVisible ? `${delay}s` : "0s" }}
    >
      {children}
    </div>
  );
};

export default Reveal;