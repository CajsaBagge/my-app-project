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

  const toggleFavorite = (e) => {
     e.preventDefault(); 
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
    <button
      onClick={toggleFavorite}
      className="w-10 h-10 rounded-full flex items-center justify-center bg-black/40 hover:bg-black/60 transition-colors duration-300"
    >
      {isFavorite ? (
        <FaHeart className="text-red-500 text-lg" />
      ) : (
        <FaRegHeart className="text-white text-lg" />
      )}
    </button>
  );
};

export default LikeButton;
