import { useTranslation } from "react-i18next";
import styles from "./Method.module.css";
import { FaComments, FaBookOpen, FaUserCheck } from "react-icons/fa";

const methodKeys = [
  { key: "conversation", icon: <FaComments /> },
  { key: "resources", icon: <FaBookOpen /> },
  { key: "personalized", icon: <FaUserCheck /> },
];

function Method() {
  const { t } = useTranslation();

  return (
    <section className={styles.method}>

      <div className={styles.header}>
        <h2>{t("about.method.title")}</h2>
        <p>
          {t("about.method.description")}
        </p>
      </div>


      <div className={styles.cards}>

        {methodKeys.map((item) => (
          <div
            className={styles.card}
            key={item.key}
          >

            <div className={styles.icon}>
              {item.icon}
            </div>

            <h3>{t(`about.method.items.${item.key}.title`)}</h3>

            <p>{t(`about.method.items.${item.key}.text`)}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Method;