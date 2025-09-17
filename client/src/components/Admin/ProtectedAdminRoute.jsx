import { Navigate, Outlet } from "react-router-dom";
import { useAdmin } from "../../context/Admin/AdminAuthContext";

const ProtectedAdminRoute = () => {

  const { isAdminLoggedIn } = useAdmin();

  return isAdminLoggedIn ? <Outlet /> : <Navigate to="/admin/login" />

};

export default ProtectedAdminRoute;