import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

import styles from "./LoginForm.module.css";

import { FiLock, FiMail } from "react-icons/fi";

import Input from "../../../../../components/ui/Input/Input";
import Button from "../../../../../components/ui/Button/Button";

import useAuth from "../../../../../hooks/useAuth";

const LoginForm = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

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
        <span className={styles.loginBadge}>ورود به حساب</span>

        <h1 className={styles.loginTitle}>خوش برگشتی</h1>

        <p className={styles.loginDescription}>
          اطلاعات حساب کاربری خود را وارد کنید.
        </p>

        <form className={styles.loginForm} onSubmit={handleSubmit}>
          <Input
            label="ایمیل"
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
            label="رمز عبور"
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
              مرا به خاطر بسپار
            </label>

            <a href="#" className={styles.forgotPassword}>
              فراموشی رمز عبور
            </a>
          </div>

          {error && <p className={styles.errorMessage}>{error}</p>}

          <Button
            className={styles.loginButton}
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? "در حال ورود..." : "ورود"}
          </Button>
        </form>

        <p className={styles.registerText}>
          حساب کاربری ندارید؟
          <Link to="/register">ثبت نام</Link>
        </p>
      </div>
    </section>
  );
};

export default LoginForm;