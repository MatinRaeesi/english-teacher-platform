import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import styles from "./Footer.module.css";
import Reveal from "../../ui/Reveal/Reveal";

import {
  FiInstagram,
  FiSend,
  FiMail,
  FiPhone,
  FiCompass,
  FiHeadphones,
  FiShare2,
  FiHeart,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  const { t } = useTranslation();

  const quickLinks = [
    { title: t("nav.home"), path: "/" },
    { title: t("nav.courses"), path: "/courses" },
    { title: t("nav.resources"), path: "/about" },
    { title: t("nav.contact"), path: "/contact" },
  ];

  return (
    <Reveal>
      <footer className={styles.footerSection}>
        <div className={styles.footerGlow}></div>

        <div className={styles.footerContainer}>
          {/* Brand */}
          <div className={styles.footerBrand}>
            <h2 className={styles.footerLogo}>استاد نگار</h2>
            <p className={styles.footerText}>{t("footer.description")}</p>
          </div>

          {/* Links */}
          <div className={styles.footerLinks}>
            <h3>
              <span className={`${styles.headingIcon} ${styles.iconPurple}`}>
                <FiCompass />
              </span>
              {t("footer.quickLinks")}
            </h3>

            {quickLinks.map((link) => (
              <Link key={link.path} to={link.path}>
                {link.title}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div className={styles.footerContact}>
            <h3>
              <span className={`${styles.headingIcon} ${styles.iconBlue}`}>
                <FiHeadphones />
              </span>
              {t("footer.contactUs")}
            </h3>

            <div className={styles.footerContactItem}>
              <span className={`${styles.contactIcon} ${styles.iconGreen}`}>
                <FiPhone />
              </span>
              <span>{t("footer.phone")}</span>
            </div>

            <div className={styles.footerContactItem}>
              <span className={`${styles.contactIcon} ${styles.iconOrange}`}>
                <FiMail />
              </span>
              <span>{t("footer.email")}</span>
            </div>
          </div>

          {/* Social */}
          <div className={styles.footerSocials}>
            <h3>
              <span className={`${styles.headingIcon} ${styles.iconPink}`}>
                <FiShare2 />
              </span>
              {t("footer.socials")}
            </h3>

            <div className={styles.footerSocialIcons}>
              <a href="#" className={styles.socialInstagram}>
                <FiInstagram />
              </a>
              <a href="#" className={styles.socialTelegram}>
                <FiSend />
              </a>
              <a href="#" className={styles.socialWhatsapp}>
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className={styles.footerBottom}>
          <p>
            {t("footer.copyright")} <br /> {t("footer.developer")}{" "}
            <a href="https://matinraeesi.ir" className={styles.developerLink}>
              MR
            </a>
          </p>
          <span className={styles.madeWith}>
            Made with <FiHeart className={styles.heartIcon} />
          </span>
        </div>
      </footer>
    </Reveal>
  );
};

export default Footer;
