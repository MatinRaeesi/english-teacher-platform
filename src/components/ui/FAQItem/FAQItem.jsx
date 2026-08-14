import { useState } from "react";
import { FaChevronDown, FaRegQuestionCircle } from "react-icons/fa";

import styles from "./FAQItem.module.css";

const FAQItem = ({ item }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className={`${styles.faqItem} ${open ? styles.faqItemOpen : ""}`}>
      <button
        className={styles.question}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className={styles.questionText}>
          <FaRegQuestionCircle className={styles.questionIcon} />
          {item.question}
        </span>

        <FaChevronDown
          className={`${styles.icon} ${open ? styles.rotate : ""}`}
        />
      </button>

      <div className={`${styles.answerWrapper} ${open ? styles.answerOpen : ""}`}>
        <div className={styles.answerInner}>
          <p className={styles.answer}>{item.answer}</p>
        </div>
      </div>
    </div>
  );
};

export default FAQItem;