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

      if (!res.ok) {
        alert("Något gick fel med beställningen.");
        return;
      }

      // Spara en kopia av varukorgen innan du tömmer den
      const purchasedItems = [...cart];

      clearCart();

      // Navigera till OrderPage med kundnamn och köpta produkter
      navigate("/order/confirmation", { state: { customerName: user.firstname, items: purchasedItems } });

    } catch (error) {
      console.error("Fel vid beställning:", error);
      alert("Kunde inte genomföra beställningen.");
    }
  };

  return (
    <>
      <CartItemsList 
        cart={cart} 
        removeFromCart={removeFromCart} 
        updateQuantity={updateQuantity} 
      />

      <div className="text-center flex items-center justify-center mt-10">
        <button
          onClick={handleBuy}
          className="flex items-center justify-center gap-2 w-60 px-6 py-3 rounded-lg font-semibold text-white bg-purple-600 hover:bg-purple-700 shadow-md transition duration-300"
        >
          Köp
        </button>
      </div>
    </>
  );
}

export default CheckoutPage;
