import { useCart } from "../context/CartContext";
import CartItemsList from "../components/CartItemsList";
import { Link } from "react-router-dom";



const BasketPage = () => {

  const { cart, removeFromCart, updateQuantity } = useCart();


  return (
    <>

    <CartItemsList cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity}/>

    <Link to="/checkout">
    <p className="border-2 border-black w-60 bg-orange-300">Till kassan </p>
    </Link>





    </>
  );
}
export default BasketPage;