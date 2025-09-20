import { Link } from "react-router-dom";

const Spot = ({ image, text, link }) => {


  return (
       <div className="relative w-full h-80 rounded-xl overflow-hidden shadow-lg group">
      {/* Bild med zoom-effekt */}
      <img
        src={image}
        alt={text}
        className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
      />

      {/* Gradient overlay med text och knapp */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">{text}</h2>
          <Link
            to={link}
            className="inline-block bg-white/20 hover:bg-white/40 text-white px-4 py-2 rounded-lg backdrop-blur-sm transition"
          >
           Utforska
          </Link>
        </div>
      </div>
    </div>

  );
};

export default Spot;