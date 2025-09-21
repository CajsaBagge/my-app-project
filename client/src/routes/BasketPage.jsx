import { useCart } from "../context/CartContext";
import CartItemsList from "../components/CartItemsList";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";



const BasketPage = () => {

  const { cart, removeFromCart, updateQuantity } = useCart();


  return (
    <>

     <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-center mt-10">
        Varukorgen
      </h1>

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