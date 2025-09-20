import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAdmin } from "../../context/Admin/AdminAuthContext";
import { FaUserShield } from "react-icons/fa";

const AdminLoginPage = () => {
  const { adminLogin, adminError } = useAdmin();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminLogin(form.email, form.password);
      navigate("/admin/products");
    } catch (err) {
      console.error("Admin login misslyckades:", err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        {/* Ikon */}
        <div className="flex justify-center mb-6">
          <FaUserShield className="text-purple-600 text-6xl" />
        </div>

        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Admin Login</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Lösenord"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            type="submit"
            className="w-full py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition"
          >
            Logga in
          </button>
          {adminError && <p className="text-red-500 text-center">{adminError}</p>}
        </form>
      </div>
    </div>
  );
};

export default AdminLoginPage;






