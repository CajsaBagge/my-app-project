import { FaLock, FaShippingFast, FaTruck, FaUndo } from "react-icons/fa";

const Icons = () => {
  const features = [
    {
      icon: <FaLock className="text-4xl text-green-500 transition-transform duration-300" />,
      title: "Säker betalning",
      description: "Betala tryggt med våra säkra betalningsmetoder."
    },
    {
      icon: <FaShippingFast className="text-4xl text-blue-500 transition-transform duration-300" />,
      title: "Expressleverans",
      description: "Snabb leverans direkt till din dörr."
    },
    {
      icon: <FaTruck className="text-4xl text-blue-500 transition-transform duration-300" />,
      title: "Gratis frakt",
      description: "Vi bjuder på frakten vid köp över 5000 SEK."
    },
    {
      icon: <FaUndo className="text-4xl text-green-500 transition-transform duration-300" />,
      title: "Gratis retur",
      description: "Lämna tillbaka din bil kostnadsfritt om något inte stämmer."
    },
  ];

  return (
    <div className="max-w-6xl mx-auto my-12 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 hover:scale-105"
          >
            <div className="mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Icons;

