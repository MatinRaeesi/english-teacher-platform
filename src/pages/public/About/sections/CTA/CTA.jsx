import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import styles from "./CTA.module.css";
import Button from "../../../../../components/ui/Button/Button";

function CTA() {
  const { t } = useTranslation();

  return (
    <section className={styles.cta}>
      <motion.div
        className={styles.content}
        initial={{
          opacity: 0,
          y: 50,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.7,
        }}
      >
        <h2>{t("about.cta.title")}</h2>

        <p>
          {t("about.cta.description")}
        </p>

        <motion.div
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
        >
          <Button><a href="/contact">{t("about.cta.button")}</a></Button>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default CTA;