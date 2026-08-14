import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  FiHome,
  FiBookOpen,
  FiCompass,
  FiPhoneCall,
  FiLogIn,
  FiSun,
  FiMoon,
  FiGlobe,
} from "react-icons/fi";
import { MdModelTraining } from "react-icons/md";

import styles from "./Navbar.module.css";
import Button from "../../ui/Button/Button";
import Avatar from "../../ui/Avatar/Avatar";
import useTheme from "../../../hooks/useTheme";
import useAuth from "../../../hooks/useAuth";

const panelPathByRole = {
  student: "/student/dashboard",
  teacher: "/teacher/dashboard",
  admin: "/admin/dashboard",
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { t, i18n } = useTranslation();
  const { user, isAuthenticated } = useAuth();
  const closeMenu = () => setMenuOpen(false);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === "fa" ? "en" : "fa");
  };

  const panelPath = user ? panelPathByRole[user.role] || "/" : "/";
  const logoSrc = theme === "dark" ? "/images/logoW.png" : "/images/logoP.png";

  const navLinks = [
    { title: t("nav.home"), path: "/", icon: <FiHome />, color: "purple" },
    {
      title: t("nav.resources"),
      path: "/resources",
      icon: <MdModelTraining />,
      color: "primary",
    },
    { title: t("nav.courses"), path: "/courses", icon: <FiBookOpen />, color: "orange" },
    { title: t("nav.about"), path: "/about", icon: <FiCompass />, color: "green" },
    { title: t("nav.contact"), path: "/contact", icon: <FiPhoneCall />, color: "blue" },
  ];

  return (
    <header className={styles.navbar}>
      <div className={styles.navbarContainer}>
        {/* Logo */}
        <div className={styles.navbarLogo}>
          <a href="/">
            <img src={logoSrc} alt="RN" />
          </a>
        </div>

        {/* Desktop Menu */}
        <nav className={styles.navbarMenu}>
          {navLinks.map((link) => (
            <Link key={link.path} to={link.path} className={styles.navbarLink}>
              <span className={`${styles.linkIcon} ${styles[link.color]}`}>
                {link.icon}
              </span>
              {link.title}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className={styles.navbarActions}>
          <button className={styles.iconToggle} onClick={toggleLanguage} title="EN/FA">
            <FiGlobe />
            <span className={styles.toggleLabel}>
              {i18n.language === "fa" ? "EN" : "FA"}
            </span>
          </button>

          <button className={styles.iconToggle} onClick={toggleTheme} title="Theme">
            {theme === "light" ? <FiMoon /> : <FiSun />}
          </button>

          {isAuthenticated ? (
            <Link to={panelPath} className={styles.navbarUser}>
              <Avatar src={user.avatarUrl} name={user.fullName} />
              <span className={styles.navbarUserName}>{user.fullName}</span>
            </Link>
          ) : (
            <Link to="/login">
              <Button>
                <FiLogIn />
                {t("nav.loginButton")}
              </Button>
            </Link>
          )}
        </div>

        <div className={styles.mobileUserArea}>
          {isAuthenticated ? (
            <Link to={panelPath} className={styles.navbarUser}>
              <Avatar src={user.avatarUrl} name={user.fullName} size="lg" />
              <span className={styles.navbarUserName}>{user.fullName}</span>
            </Link>
          ) : (
            <Link to="/login">
              <Button>
                <FiLogIn />
                {t("nav.loginButtonM")}
              </Button>
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className={styles.mobileMenuButton}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`${styles.hamburgerLine} ${menuOpen ? styles.lineOneActive : ""}`} />
          <span className={`${styles.hamburgerLine} ${menuOpen ? styles.lineTwoActive : ""}`} />
          <span className={`${styles.hamburgerLine} ${menuOpen ? styles.lineThreeActive : ""}`} />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`${styles.mobileDrawer} ${menuOpen ? styles.mobileDrawerOpen : ""}`}>
        <div className={styles.mobileDrawerHeader}>
          <img src={logoSrc} alt="RN" className={styles.mobileDrawerLogoImg} />
        </div>

        <nav className={styles.mobileDrawerMenu}>
          {navLinks.map((link) => (
            <Link key={link.path} to={link.path} onClick={closeMenu}>
              <span className={`${styles.linkIcon} ${styles[link.color]}`}>
                {link.icon}
              </span>
              {link.title}
            </Link>
          ))}
        </nav>

        <div className={styles.mobileDrawerToggles}>
          <button className={styles.iconToggleDark} onClick={toggleLanguage}>
            <FiGlobe />
            {i18n.language === "fa" ? "English" : "فارسی"}
          </button>

          <button className={styles.iconToggleDark} onClick={toggleTheme}>
            {theme === "light" ? <FiMoon /> : <FiSun />}
            {theme === "light"
              ? i18n.language === "fa"
                ? "تاریک"
                : "Dark"
              : i18n.language === "fa"
                ? "روشن"
                : "Light"}
          </button>
        </div>
      </div>

      {/* Overlay */}
      {menuOpen && <div className={styles.mobileOverlay} onClick={closeMenu} />}
    </header>
  );
};

export default Navbar;