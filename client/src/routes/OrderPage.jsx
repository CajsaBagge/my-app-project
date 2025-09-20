import { useLocation } from "react-router-dom";

const OrderPage = () => {
  const location = useLocation();
  const { customerName, items } = location.state || {};

  const total = items?.reduce((sum, item) => sum + item.price * item.quantity, 0) || 0;

  return (
    <div className="max-w-3xl mx-auto mt-12 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold mb-4 text-center">Tack för din beställning!</h2>

      {customerName && (
        <p className="text-lg mb-6 text-center">
          Din beställning är registrerad, {customerName}.
        </p>
      )}

      {items && items.length > 0 && (
        <div className="border-t border-gray-200">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between py-4 border-b border-gray-200">
              <div className="flex gap-4 items-center">
                <img src={item.image_url} alt={item.name} className="w-20 h-auto" />
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-gray-600">
                    {item.price} kr x {item.quantity}
                  </p>
                </div>
              </div>
              <p className="font-medium">{item.price * item.quantity} kr</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 text-right">
        <p className="text-xl font-bold">Totalt: {total} kr</p>
      </div>
    </div>
  );
};

export default OrderPage;


