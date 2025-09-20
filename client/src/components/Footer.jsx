import { Link } from "react-router-dom";
import { FaCar } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white rounded-lg shadow-sm m-4">
      <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          {/* Ikon och namn */}
          <Link to="/" className="flex items-center mb-4 sm:mb-0 space-x-2">
            <FaCar className="text-3xl" />
            <span className="self-center text-1xl font-semibold whitespace-nowrap">Hjalmar & Everts bilhandel</span>
          </Link>

          {/* Footer-länkar */}
          <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-gray-500 sm:mb-0">
            <li>
              <Link to="/about" className="hover:underline me-4 md:me-6">Om oss</Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:underline me-4 md:me-6">Integritetspolicy</Link>
            </li>
            <li>
              <Link to="/terms" className="hover:underline me-4 md:me-6">Villkor</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline">Kontakt</Link>
            </li>
          </ul>
        </div>

        <hr className="my-6 border-gray-200 sm:mx-auto lg:my-8" />

        <span className="block text-sm text-gray-500 sm:text-center">
          © {new Date().getFullYear()} <Link to="/" className="hover:underline">Bilhandeln™</Link>. Alla rättigheter reserverade.
        </span>
      </div>
    </footer>
  );
};

export default Footer;

