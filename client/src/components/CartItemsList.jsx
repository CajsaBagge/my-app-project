import { FaTrashAlt } from "react-icons/fa";

const CartItemsList = ({ cart, updateQuantity, removeFromCart }) => {
  return (
    <>
      <table className="w-full text-left border-collapse border border-black hidden sm:table mt-10">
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
              <td className="p-2 flex items-center gap-2">
                <img src={item.image_url} alt={item.name} className="w-20 h-auto" />
                {item.name}
              </td>
              <td className="p-2 border border-black">{item.price} kr</td>
              <td className="p-2 border border-black">
                <select
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                  className="border p-1"
                >
                  {[...Array(10).keys()].map((num) => (
                    <option key={num + 1} value={num + 1}>
                      {num + 1}
                    </option>
                  ))}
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

<div className="sm:hidden flex flex-col gap-4 mt-5">
  {cart.map((item) => (
    <div
      key={item.id}
      className="border rounded-lg shadow-md p-4 flex justify-between items-center"
    >
      <div className="flex items-center gap-3">
        <img src={item.image_url} alt={item.name} className="w-20 h-auto rounded" />
        <div className="flex flex-col">
          <p className="font-semibold">{item.name}</p>
          <p className="text-gray-600">{item.price} kr</p>
        </div>
      </div>

      <div className="flex flex-col items-end gap-2">
        <p className="text-gray-800 font-medium">
          Totalt: {item.price * item.quantity} kr
        </p>
        <div className="flex items-center gap-2">
          <select
            value={item.quantity}
            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
            className="border p-1 rounded"
          >
            {[...Array(10).keys()].map((num) => (
              <option key={num + 1} value={num + 1}>
                {num + 1}
              </option>
            ))}
          </select>
          <button onClick={() => removeFromCart(item.id)}>
            <FaTrashAlt className="text-red-500 text-lg" />
          </button>
        </div>
      </div>
    </div>
  ))}
</div>


    </>
  );
};

export default CartItemsList;
