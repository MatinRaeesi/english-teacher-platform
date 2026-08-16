import { useTranslation } from "react-i18next";

import AuthLayout from "../../../components/auth/AuthLayout/AuthLayout";
import AuthBanner from "../../../components/auth/AuthBanner/AuthBanner";

import RegisterForm from "./sections/RegisterForm/RegisterForm";
import Reveal from "../../../components/ui/Reveal/Reveal";
import SEO from "../../../components/SEO/SEO";

const Register = () => {
  const { t } = useTranslation();

  return (
    <>
      <SEO
        title={t("auth.register.seo.title")}
        description={t("auth.register.seo.description")}
      />

      <Reveal>
        <AuthLayout
          banner={
            <AuthBanner
              badge={t("auth.register.banner.badge")}
              title={t("auth.register.banner.title")}
              subtitle={t("auth.register.banner.subtitle")}
              description={t("auth.register.banner.description")}
              image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200"
            />
          }
        >
          <RegisterForm />
        </AuthLayout>
      </Reveal>
    </>
  );
};

export default Register;