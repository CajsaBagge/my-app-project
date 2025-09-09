import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const RegisterPage = () => {
  const { register, error } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ 
    firstname: "",
    lastname: "", 
    email: "",
    password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
       ...prev, [name]: value 
      }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await register(form.email, form.firstname, form.lastname, form.password);
      navigate("/"); 
    } catch (err) {
      console.error("Registrering misslyckades:", err.message);
    }
  };

  return (
    <form onSubmit={handleRegister}>
      <input name="firstname" value={form.firstname} onChange={handleChange} placeholder="Förnamn" />
      <input name="lastname" value={form.lastname} onChange={handleChange} placeholder="Efternamn" />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Lösenord" />
      <button type="submit">Registrera</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
};

export default RegisterPage;
