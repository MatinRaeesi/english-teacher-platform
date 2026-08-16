import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import styles from "./LoginForm.module.css";

import { FiLock, FiMail } from "react-icons/fi";

import Input from "../../../../../components/ui/Input/Input";
import Button from "../../../../../components/ui/Button/Button";

import useAuth from "../../../../../hooks/useAuth";

const LoginForm = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const data = await login({ email, password });
      navigate(`/${data.role}/dashboard`);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className={styles.loginFormSection}>
      <div className={styles.loginFormCard}>
        <span className={styles.loginBadge}>{t("auth.login.form.badge")}</span>

        <h1 className={styles.loginTitle}>{t("auth.login.form.title")}</h1>

        <p className={styles.loginDescription}>{t("auth.login.form.description")}</p>

        <form className={styles.loginForm} onSubmit={handleSubmit}>
          <Input
            label={t("auth.login.form.email")}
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
            label={t("auth.login.form.password")}
            type="password"
            placeholder="••••••••"
            icon={<FiLock />}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
          />

          <div className={styles.loginOptions}>
            <label className={styles.rememberMe}>
              <input type="checkbox" />
              {t("auth.login.form.rememberMe")}
            </label>

            <a href="#" className={styles.forgotPassword}>
              {t("auth.login.form.forgotPassword")}
            </a>
          </div>

          {error && <p className={styles.errorMessage}>{error}</p>}

          <Button
            className={styles.loginButton}
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? t("auth.login.form.submitting") : t("auth.login.form.submit")}
          </Button>
        </form>

        <p className={styles.registerText}>
          {t("auth.login.form.noAccount")}
          <Link to="/register">{t("auth.login.form.register")}</Link>
        </p>
      </div>
    </section>
  );
};

export default LoginForm;