import { useCart } from "../context/CartContext";
import CartItemsList from "../components/CartItemsList";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";



const BasketPage = () => {

  const { cart, removeFromCart, updateQuantity } = useCart();


  return (
    <>

      <CartItemsList cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} />

       <Link to="/checkout" className="flex items-center justify-center mt-10">
      <button className="flex items-center justify-center gap-2 w-60 px-6 py-3 rounded-lg font-semibold text-white bg-purple-600 hover:bg-purple-700 shadow-md transition duration-300">
        <FaShoppingCart className="text-lg" />
        Till kassan
      </button>
    </Link>





    </>
  );
}
export default BasketPage;