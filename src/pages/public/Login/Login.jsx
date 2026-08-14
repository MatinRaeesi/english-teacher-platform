import AuthLayout from "../../../components/auth/AuthLayout/AuthLayout";
import AuthBanner from "../../../components/auth/AuthBanner/AuthBanner";

import LoginForm from "./sections/LoginForm/LoginForm";
import Reveal from "../../../components/ui/Reveal/Reveal";

const Login = () => {
  return (
    <Reveal>
      <AuthLayout
        banner={
          <AuthBanner
            badge="English Learning Platform"
            title="خوش اومدی 👋"
            subtitle="دوباره یادگیری رو شروع کن"
            description="به پنل اختصاصی خودت وارد شو، تمرین‌ها را ارسال کن، فایل‌های آموزشی را دریافت کن و مستقیماً با استاد در ارتباط باش."
            image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200"
          />
        }
      >
        <LoginForm />
      </AuthLayout>
    </Reveal>
  );
};

export default Login;
