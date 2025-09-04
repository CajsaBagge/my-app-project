import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    register(); // fake register (sen API-anrop)
    navigate("/home");
  };
  return (
    <>
      <form onSubmit={handleRegister}>
        <input type="text" placeholder="Användarnamn" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Lösenord" />
        <button type="submit">Registrera</button>
      </form>

    </>
  );
}
export default RegisterPage;
