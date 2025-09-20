import { Link } from "react-router-dom";
import Headerpic from "../../../server/public/assets/images/hjalmar&evert.png"
import { FaHeart } from "react-icons/fa";
import { FaShoppingBasket, FaBars} from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaRegUserCircle } from "react-icons/fa";




const Header = ({ setMenuOpen }) => {

  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  const { cart } = useCart();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    navigate(`/search?query=${searchTerm}`);
    setSearchTerm("");
  };


  return (

    <header className="flex flex-col sm:flex-row  p-2 gap-4 ">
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
            className="w-80 rounded-xl px-3 py-2"
          />
        </form>


        <div className="flex gap-4 sm:ml-auto">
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


          <Link to="/login">
            <FaRegUserCircle className="text-3xl" />
          </Link>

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
}
export default Header;