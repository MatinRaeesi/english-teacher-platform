import { useState } from "react";
import { useNavigate } from "react-router-dom";

import styles from "./RegisterForm.module.css";

import { FiMail, FiLock, FiUser, FiPhone } from "react-icons/fi";

import Input from "../../../../../components/ui/Input/Input";
import Button from "../../../../../components/ui/Button/Button";

import useAuth from "../../../../../hooks/useAuth";

const RegisterForm = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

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
      setError("رمز عبور و تکرار آن یکسان نیستند");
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
        <span className={styles.badge}>ایجاد حساب</span>

        <h1 className={styles.title}>ثبت نام</h1>

        <p className={styles.description}>اطلاعات زیر را تکمیل کنید.</p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <Input
            label="نام و نام خانوادگی"
            placeholder="مثلاً علی رضایی"
            icon={<FiUser />}
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              setError("");
            }}
          />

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
            label="شماره موبایل"
            type="tel"
            placeholder="09*********"
            icon={<FiPhone />}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setError("");
            }}
          />

          <Input
            label="رمز عبور"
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
            label="تکرار رمز عبور"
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
            <span>قوانین و شرایط استفاده را می‌پذیرم.</span>
          </label>

          {error && <p className={styles.errorMessage}>{error}</p>}

          <Button className={styles.button} type="submit" disabled={isLoading}>
            {isLoading ? "در حال ثبت‌نام..." : "ثبت نام"}
          </Button>
        </form>

        <p className={styles.loginText}>
          قبلاً ثبت نام کرده‌اید؟
          <a href="/login">ورود</a>
        </p>
      </div>
    </section>
  );
};

export default RegisterForm;