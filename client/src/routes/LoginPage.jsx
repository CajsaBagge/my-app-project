import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useState } from "react";

const LoginPage = () => {
  const { isLoggedIn, user, login, logout, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Hela location-objektet sparas så vi kan navigera tillbaka exakt dit
  const from = location.state?.from || { pathname: "/" };

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(form.email, form.password);
      // Navigera tillbaka till den sidan användaren ville till
      navigate(from, { replace: true });
    } catch (err) {
      console.error("Login misslyckades:", err.message);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/"); // Navigera till startsidan efter logout
  };

  // Om användaren redan är inloggad
  if (isLoggedIn) {
    return (
      <div className="flex flex-col items-center mt-20 mb-48 px-4">
        <h2 className="text-2xl font-bold mb-4">Hej, {user.firstname}!</h2>
        <p className="mb-4">Du är redan inloggad.</p>
        <button
          onClick={handleLogout}
          className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Logga ut
        </button>
      </div>
    );
  }

  // Om användaren inte är inloggad, visa login-formulär
  return (
    <div className="flex justify-center items-start min-h-screen bg-gray-50 px-4 sm:mt-10">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8 mt-20">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Logga in
        </h1>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Email
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Din email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Lösenord
            </label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Ditt lösenord"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm font-medium text-center">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition duration-200"
          >
            Logga in
          </button>
        </form>

        <p className="text-sm text-gray-600 text-center mt-6">
          Har du inget konto?{" "}
          <Link
            to="/register"
            className="text-purple-600 font-medium hover:underline"
          >
            Skapa konto
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
