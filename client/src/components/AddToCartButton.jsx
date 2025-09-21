import { useState } from "react";
import { useCart } from "../context/CartContext";
import { FaCheck } from "react-icons/fa";

const AddToCartButton = ({ product }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);

    // Dölj bekräftelsen efter 2 sekunder
    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center">
      <button
        onClick={handleAddToCart}
        type="button"
        className="text-purple-500 border border-purple-500 
               hover:bg-purple-500 hover:text-white 
               focus:ring-4 focus:outline-none focus:ring-purple-300 
               font-medium rounded-lg text-sm px-6 py-3 text-center 
               transition duration-200 flex items-center gap-2"
      >
        Lägg till i varukorg
      </button>

      <span
        className={`mt-2 text-green-600 text-sm flex items-center gap-1 transition-opacity duration-500 ${
          added ? "opacity-100" : "opacity-0"
        }`}
      >
        <FaCheck /> Tillagd i varukorgen!
      </span>
    </div>
  );
};

export default AddToCartButton;
