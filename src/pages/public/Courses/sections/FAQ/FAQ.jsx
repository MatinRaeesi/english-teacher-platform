import { useTranslation } from "react-i18next";

import styles from "./FAQ.module.css";

import SectionHeader from "../../../../../components/ui/SectionHeader/SectionHeader";
import FAQItem from "../../../../../components/ui/FAQItem/FAQItem";

const faqKeys = ["item1", "item2", "item3"];

const FAQ = () => {
  const { t } = useTranslation();

  const faq = faqKeys.map((key) => ({
    id: key,
    question: t(`courses.faq.items.${key}.question`),
    answer: t(`courses.faq.items.${key}.answer`),
  }));

  return (
    <section className={styles.faqSection}>
      <div className={styles.faqContainer}>
        <SectionHeader
          badge={t("courses.faq.badge")}
          title={t("courses.faq.title")}
          highlight={t("courses.faq.highlight")}
          description={t("courses.faq.description")}
        />

        <div className={styles.faqList}>
          {faq.map((item) => (
            <FAQItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;