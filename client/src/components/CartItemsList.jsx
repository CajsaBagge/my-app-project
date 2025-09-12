import { FaTrashAlt } from "react-icons/fa";

const CartItemsList = ({ cart, updateQuantity, removeFromCart }) => {
  return (
    <table className="w-full text-left border-collapse border border-black">
      <thead>
        <tr>
          <th className="p-2 border border-black">Produkt</th>
          <th className="p-2 border border-black">Pris</th>
          <th className="p-2 border border-black">Antal</th>
          <th className="p-2 border border-black">Totalt</th>
          <th className="p-2 border border-black">Åtgärder</th>
        </tr>
      </thead>
      <tbody>
        {cart.map((item) => (
          <tr key={item.id} className="border border-black">
            <td>
              <img src={item.image_url} alt={item.name} className="w-24 h-auto" />

              {item.name}</td>
            <td className="p-2 border border-black">{item.price} kr</td>
            <td className="p-2 border border-black">
              <select
                value={item.quantity}
                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                className="border p-1"
              >
                <option value={10}>10</option>
                <option value={9}>9</option>
                <option value={8}>8</option>
                <option value={7}>7</option>
                <option value={6}>6</option>
                <option value={5}>5</option>
                <option value={4}>4</option>
                <option value={3}>3</option>
                <option value={2}>2</option>
                <option value={1}>1</option>
                <option value={0}>0</option>
              </select>
            </td>
            <td className="p-2 border border-black">{item.price * item.quantity} kr</td>
            <td className="p-2 border border-black text-center">
              <button onClick={() => removeFromCart(item.id)}>
                <FaTrashAlt className="text-red-500" />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CartItemsList;