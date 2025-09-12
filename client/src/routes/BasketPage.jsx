import { useCart } from "../context/CartContext";
import CartItemsList from "../components/CartItemsList";


const BasketPage = () => {

  const { cart, removeFromCart, updateQuantity } = useCart();


  return (
    <>

    <CartItemsList cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity}/>





    </>
  );
}
export default BasketPage;