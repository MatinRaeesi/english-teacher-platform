import { Outlet } from "react-router-dom";

import Navbar from "../components/layout/Navbar/Navbar";
import Footer from "../components/layout/Footer/Footer";
import ScrollProgress from "../components/ui/ScrollProgress/ScrollProgress";

const MainLayout = () => {
  return (
    <>
      <Navbar />

      <Outlet />

      <Footer />

      <ScrollProgress />
    </>
  );
};

export default MainLayout;
