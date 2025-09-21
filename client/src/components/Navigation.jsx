import { useCategories } from "../context/CategoryContext";
import { Link, useLocation } from "react-router-dom";

const Navigation = ({ menuOpen, setMenuOpen }) => {
  const { categories } = useCategories();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="p-2 sm:flex sm:justify-center sm:mb-4">
      {/* Wrapper för animation på små skärmar */}
      <div
        className={`overflow-hidden transition-all duration-300 sm:overflow-visible sm:transition-none ${
          menuOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        {/* flex på mobiler, grid/tabs på desktop */}
        <ul className="flex flex-col sm:grid sm:grid-flow-col sm:auto-cols-fr sm:border-b sm:border-gray-300 gap-6">
          <li>
            <Link
              to="/news"
              className={`block py-3 pl-2  transition-colors duration-200 border-b-2 ${
                isActive("/news")
                  ? "text-purple-600 font-semibold border-purple-500"
                  : "text-gray-600 hover:text-purple-600 border-transparent hover:border-purple-400"
              }`}
              onClick={() => setMenuOpen(false)}
            >
              Nyheter
            </Link>
          </li>

          {categories.map((category) => (
            <li key={category.id}>
              <Link
                to={`/categories/${category.slug}`}
                className={`block py-3 pl-2 transition-colors duration-200 border-b-2 ${
                  isActive(`/categories/${category.slug}`)
                    ? "text-purple-600 font-semibold border-purple-500"
                    : "text-gray-600 hover:text-purple-600 border-transparent hover:border-purple-400"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;



