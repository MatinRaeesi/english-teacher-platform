import { useTranslation } from "react-i18next";

import AuthLayout from "../../../components/auth/AuthLayout/AuthLayout";
import AuthBanner from "../../../components/auth/AuthBanner/AuthBanner";

import LoginForm from "./sections/LoginForm/LoginForm";
import Reveal from "../../../components/ui/Reveal/Reveal";
import SEO from "../../../components/SEO/SEO";

const Login = () => {
  const { t } = useTranslation();

  return (
    <>
      <SEO
        title={t("auth.login.seo.title")}
        description={t("auth.login.seo.description")}
      />

      <Reveal>
        <AuthLayout
          banner={
            <AuthBanner
              badge={t("auth.login.banner.badge")}
              title={t("auth.login.banner.title")}
              subtitle={t("auth.login.banner.titleHighlight")}
              description={t("auth.login.banner.description")}
              image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200"
            />
          }
        >
          <LoginForm />
        </AuthLayout>
      </Reveal>
    </>
  );
};

export default Login;