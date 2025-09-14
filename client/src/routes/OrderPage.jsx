import { useLocation } from "react-router-dom";

const OrderPage = () => {
  const location = useLocation();
  const { customerName } = location.state || {};

  return (
    <div className="p-4 text-center">
      <h2 className="text-2xl font-bold mb-4">Tack för din beställning!</h2>
      {customerName ? (
        <p className="text-lg">Din beställning är registrerad, {customerName}.</p>
      ) : (
        <p className="text-lg">Din beställning är registrerad.</p>
      )}
    </div>
  );
};

export default OrderPage;