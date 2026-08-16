import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import styles from "./RegisterForm.module.css";

import { FiMail, FiLock, FiUser, FiPhone } from "react-icons/fi";

import Input from "../../../../../components/ui/Input/Input";
import Button from "../../../../../components/ui/Button/Button";

import useAuth from "../../../../../hooks/useAuth";

const RegisterForm = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError(t("auth.register.form.passwordMismatch"));
      return;
    }

    setIsLoading(true);
    try {
      const data = await register({ fullName, email, phone, password });
      navigate(`/${data.role}/dashboard`);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className={styles.registerSection}>
      <div className={styles.registerCard}>
        <span className={styles.badge}>{t("auth.register.form.badge")}</span>

        <h1 className={styles.title}>{t("auth.register.form.title")}</h1>

        <p className={styles.description}>{t("auth.register.form.description")}</p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <Input
            label={t("auth.register.form.fullName")}
            placeholder={t("auth.register.form.fullNamePlaceholder")}
            icon={<FiUser />}
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              setError("");
            }}
          />

          <Input
            label={t("auth.register.form.email")}
            type="email"
            placeholder="example@email.com"
            icon={<FiMail />}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
          />

          <Input
            label={t("auth.register.form.phone")}
            type="tel"
            placeholder={t("auth.register.form.phonePlaceholder")}
            icon={<FiPhone />}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setError("");
            }}
          />

          <Input
            label={t("auth.register.form.password")}
            type="password"
            placeholder="********"
            icon={<FiLock />}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
          />

          <Input
            label={t("auth.register.form.confirmPassword")}
            type="password"
            placeholder="********"
            icon={<FiLock />}
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setError("");
            }}
          />

          <label className={styles.checkbox}>
            <input type="checkbox" required />
            <span>{t("auth.register.form.terms")}</span>
          </label>

          {error && <p className={styles.errorMessage}>{error}</p>}

          <Button className={styles.button} type="submit" disabled={isLoading}>
            {isLoading ? t("auth.register.form.submitting") : t("auth.register.form.submit")}
          </Button>
        </form>

        <p className={styles.loginText}>
          {t("auth.register.form.haveAccount")}
          <Link to="/login">{t("auth.register.form.login")}</Link>
        </p>
      </div>
    </section>
  );
};

export default RegisterForm;