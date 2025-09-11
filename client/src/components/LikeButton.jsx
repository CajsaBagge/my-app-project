import { useFavorites } from "../context/FavoritesContext";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const LikeButton = ({ product }) => {
  const { favorites, addFavorite, removeFavorite } = useFavorites();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!product) return null;

  const isFavorite = favorites.some((fav) => fav.id === product.id);

  const toggleFavorite = () => {
    if (!user) {
      const confirmed = window.confirm(
        "Du måste logga in för att lägga till favoriter. Vill du gå till login-sidan?"
      );

      if (confirmed) {
        navigate("/login");
      }
      return; 
    }
    
    if (isFavorite) {
      removeFavorite(product.id);
    } else {
      addFavorite(product.id);
    }
  };

  return (
    <button onClick={toggleFavorite} className="text-xl">
      {isFavorite ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
    </button>
  );
};

export default LikeButton;