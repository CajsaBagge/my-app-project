import { createContext, useContext, useState } from "react";

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [adminError, setAdminError] = useState(null);


  const adminLogin = async (email, password) => {
    try {
      const resp = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || "Admin login misslyckades");

      setIsAdminLoggedIn(true);
      setAdminUser(data.user);
      setAdminError(null);
      return data;
    } catch (err) {
      setAdminError(err.message);
      throw err;
    }
  };

    const adminLogout = () => {
    setIsAdminLoggedIn(false);
    setAdminUser(null);
  };

   return (
  <AdminContext.Provider value={{ isAdminLoggedIn, adminUser, adminError, adminLogin, adminLogout }}>
    {children}
  </AdminContext.Provider>
)

}

export const useAdmin = () => useContext(AdminContext);