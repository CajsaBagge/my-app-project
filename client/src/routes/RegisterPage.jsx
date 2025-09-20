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
     <div className="flex justify-center items-start min-h-screen bg-gray-50 px-4 sm:mt-10">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8 mt-20">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Skapa konto
        </h2>
        <form onSubmit={handleRegister} className="space-y-4">
          <input
            name="firstname"
            value={form.firstname}
            onChange={handleChange}
            placeholder="Förnamn"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <input
            name="lastname"
            value={form.lastname}
            onChange={handleChange}
            placeholder="Efternamn"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Lösenord"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <button
            type="submit"
            className="w-full py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition duration-200"
          >
            Registrera
          </button>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
