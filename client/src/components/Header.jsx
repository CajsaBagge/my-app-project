import { Link, useNavigate } from "react-router-dom";
import Headerpic from "../../../server/public/assets/images/hjalmar&evert.png";
import { FaHeart, FaShoppingBasket, FaBars, FaRegUserCircle } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import { useAuth } from "../context/AuthContext"; // ny import

const Header = ({ setMenuOpen }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const { cart } = useCart();
  const { isLoggedIn, user } = useAuth(); // här tar vi ut auth-data

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    navigate(`/search?query=${searchTerm}`);
    setSearchTerm("");
  };

  return (
    <header className="flex flex-col sm:flex-row p-2 ">
      <Link to="/">
        <img src={Headerpic} alt="Headern" className="max-h-40" />
      </Link>

      <div className="flex items-center justify-between flex-1">
        <form onSubmit={handleSearchSubmit}>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Sök produkt"
            className="max-w-60 rounded-xl px-3 py-2"
          />
        </form>

        <div className="flex gap-4 sm:ml-auto items-center p-3">
          <Link to="/favorites">
            <FaHeart className="text-3xl" />
          </Link>

          <Link to="/basket" className="relative">
            <FaShoppingBasket className="text-3xl" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs px-2">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Login/User ikon med tooltip */}
          <div className="relative group">
            <Link to={isLoggedIn ? "/login" : "/login"}>
              <FaRegUserCircle className="text-3xl mr-2" />
            </Link>
            {isLoggedIn && (
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-purple-500 text-white text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
                Hej, {user.firstname}
              </span>
            )}
          </div>

          <button
            className="sm:hidden text-3xl"
            onClick={() => setMenuOpen(prev => !prev)}
          >
            <FaBars />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
