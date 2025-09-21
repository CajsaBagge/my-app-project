import { useState, useEffect } from "react";
import Sidebar from "../components/Admin/Sidebar";
import { Outlet, useLocation } from "react-router-dom";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { pathname } = useLocation();

  // Scrolla upp när man byter route i admin
  useEffect(() => {
    const adminMain = document.querySelector("#admin-scroll");
    if (adminMain) {
      adminMain.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname]);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar isOpen={isSidebarOpen} toggle={() => setIsSidebarOpen(!isSidebarOpen)} />

      <main id="admin-scroll" className="flex-1 overflow-auto p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;






