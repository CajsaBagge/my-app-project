import { useCart } from "../context/CartContext";
import CartItemsList from "../components/CartItemsList";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const CheckoutPage = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleBuy = async () => {
    
 if (!user) {
  const confirmed = window.confirm(
    "Du måste vara inloggad för att kunna beställa en order. Vill du gå till login-sidan?"
  );
  if (confirmed) {
    navigate("/login", { state: { from: "/checkout" } });
  }
  return;
}

    
    const orderData = {
      orderDate: new Date().toISOString().split("T")[0],
      totalAmount: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      customerId: user.id,
      orderLines: cart.map(item => ({
        productId: item.id,
        quantity: item.quantity
      }))
    };

    
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData)
      });

      const data = await res.json();

      if (!res.ok) {
        alert("Något gick fel med beställningen.");
        return;
      }

      
      clearCart();

      
      navigate("/order/confirmation", { state: { orderId: data.createdId } });

    } catch (error) {
      console.error("Fel vid beställning:", error);
      alert("Kunde inte genomföra beställningen.");
    }
  };

 return (
  <>

  <CartItemsList cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity}/>

     <div>
            <button
              onClick={handleBuy}
              className="bg-black text-white py-2 px-4 rounded-md"
            >
              Köp
            </button>
          </div>

  </>
 );
}
export default CheckoutPage;