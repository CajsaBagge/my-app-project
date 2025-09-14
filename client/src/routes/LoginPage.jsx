import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { Link } from "react-router-dom";

const LoginPage = () => {

  const { login, error } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

const location = useLocation();
const redirectTo = location.state?.from || "/";

  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await login(form.email, form.password);
      navigate(redirectTo);
    } catch (err) {
      console.error("Login misslyckades:", err.message);
    }
  };

  return (

    <div>
    <form onSubmit={handleLogin}>
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Lösenord" />
      <button type="submit">Logga in</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>

    <Link to="/register">
    <p>Skapa konto </p>
    </Link>

    </div>


  );
};

export default LoginPage;