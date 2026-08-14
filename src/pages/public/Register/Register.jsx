import AuthLayout from "../../../components/auth/AuthLayout/AuthLayout";
import AuthBanner from "../../../components/auth/AuthBanner/AuthBanner";

import RegisterForm from "./sections/RegisterForm/RegisterForm";
import Reveal from "../../../components/ui/Reveal/Reveal";

const Register = () => {
  return (
    <Reveal>
      <AuthLayout
        banner={
          <AuthBanner
            badge="Join Our Platform"
            title="شروع مسیر موفقیت"
            subtitle="همین امروز ثبت نام کن"
            description="با ساخت حساب کاربری به تمام دوره‌ها، تمرین‌ها، فایل‌های آموزشی و ارتباط مستقیم با استاد دسترسی خواهی داشت."
            image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200"
          />
        }
      >
        <RegisterForm />
      </AuthLayout>
    </Reveal>
  );
};

export default Register;
