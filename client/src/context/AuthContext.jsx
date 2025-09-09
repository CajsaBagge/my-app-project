import { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  // Registrera användare
  const register = async (email, firstname, lastname, password) => {
    try {
      const resp = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, firstname, lastname, password }),
      });

      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || "Något gick fel");

      setIsLoggedIn(true);
      setUser({ id: data.userId, email, firstname, lastname });
      setError(null);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Logga in användare
  const login = async (email, password) => {
    try {
      const resp = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || "Login misslyckades");

      setIsLoggedIn(true);
      setUser(data.user);
      setError(null);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, error, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);