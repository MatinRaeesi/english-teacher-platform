import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar/Sidebar";
import Topbar from "../components/layout/Topbar/Topbar";
import ScrollProgress from "../components/ui/ScrollProgress/ScrollProgress";
import styles from "./DashboardLayout.module.css";

const DashboardLayout = () => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={styles.dashboardLayout}>
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className={styles.dashboardContent}>
        <Topbar onMenuClick={() => setIsSidebarOpen(true)} />
        <main className={styles.pageContent}>
          <div key={location.pathname} className={styles.pageTransition}>
            <Outlet />
          </div>
        </main>
      </div>
      <ScrollProgress />
    </div>
  );
};

export default DashboardLayout;