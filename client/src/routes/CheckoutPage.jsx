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

      navigate("/order/confirmation", { state: { customerName: user.firstname, items: purchasedItems } });

    } catch (error) {
      console.error("Fel vid beställning:", error);
      alert("Kunde inte genomföra beställningen.");
    }
  };

  return (
    <div>
       <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-center mt-10">
        Kassan
      </h1>
      <CartItemsList
        cart={cart}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
      />

      <form className="mt-8 max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <div className="sm:flex gap-4">
          <div className="sm:w-1/2">
            <label htmlFor="firstName" className="block font-medium">
              Förnamn
            </label>
            <input
              type="text"
              name="firstName"
              className="block w-full p-2 border border-gray-400 rounded mt-1"
            />
          </div>
          <div className="sm:w-1/2 mt-4 sm:mt-0">
            <label htmlFor="lastName" className="block font-medium">
              Efternamn
            </label>
            <input
              type="text"
              name="lastName"
              className="block w-full p-2 border border-gray-400 rounded mt-1"
            />
          </div>
        </div>


        <div className="mt-4">
          <label htmlFor="email" className="block font-medium">
            E-post
          </label>
          <input
            type="email"
            name="email"
            className="block w-full sm:w-1/2 p-2 border border-gray-400 rounded mt-1"
          />
        </div>


        <fieldset className="border border-gray-400 p-4 rounded mt-6">
          <legend className="font-semibold px-2">Adress</legend>

          <div className="mt-2">
            <label htmlFor="street" className="block font-medium">
              Gata
            </label>
            <input
              type="text"
              name="street"
              className="block w-full p-2 border border-gray-400 rounded mt-1"
            />
          </div>

          <div className="mt-4">
            <label htmlFor="zipCode" className="block font-medium">
              Postnummer
            </label>
            <input
              type="number"
              name="zipCode"
              className="block w-1/2 p-2 border border-gray-400 rounded mt-1"
            />
          </div>

          <div className="mt-4">
            <label htmlFor="city" className="block font-medium">
              Stad
            </label>
            <input
              type="text"
              name="city"
              className="block w-full sm:w-2/3 p-2 border border-gray-400 rounded mt-1"
            />
          </div>
        </fieldset>

        <div className="mt-4 flex items-center gap-2">
          <input type="checkbox" name="newsCheckBox" id="newsCheckBox" />
          <label htmlFor="newsCheckBox" className="text-sm">
            Jag vill ta emot nyheter
          </label>
        </div>

      </form>

      <div className="text-center flex items-center justify-center mt-10">
        <button
          onClick={handleBuy}
          className="flex items-center justify-center gap-2 w-60 px-6 py-3 rounded-lg font-semibold text-white bg-purple-600 hover:bg-purple-700 shadow-md transition duration-300"
        >
          Köp
        </button>
      </div>
    </div>
  );
}

export default CheckoutPage;
