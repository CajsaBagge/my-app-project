import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const {login} = useAuth();
  const navigate = useNavigate();

    const handleLogin = (e) => {
    e.preventDefault();
    login(); // uppdaterar context
    navigate("/home"); // skicka till home
  };

  return (
    <>
{/*Ska utveckla detta, men för att skapa upp routerna behövde jah en loginpage*/ }  
        <form onSubmit={handleLogin}>
      <input type="text" placeholder="Användarnamn" />
      <input type="password" placeholder="Lösenord" />
      <button type="submit">Logga in</button>
    </form>

    
    </>
  );
}
export default LoginPage;