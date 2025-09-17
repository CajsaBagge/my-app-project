import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAdmin } from "../../context/Admin/AdminAuthContext";

const AdminLoginPage = () => {
  const { adminLogin, adminError } = useAdmin();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const result = await adminLogin(form.email, form.password);
    console.log("Login OK, result:", result);   // 👈 se om vi får svar
    navigate("/admin/products");
  } catch (err) {
    console.error("Admin login misslyckades:", err.message);
  }
};
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="bg-slate-500"
        />
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Lösenord"
          className="bg-gray-400"
        />
        <button type="submit" className="bg-stone-200">
          Logga in
        </button>
        {adminError && <p className="text-red-500">{adminError}</p>}
      </form>
    </div>
  );
};

export default AdminLoginPage;