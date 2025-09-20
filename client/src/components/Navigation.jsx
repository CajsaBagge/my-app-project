import { useCategories } from "../context/CategoryContext";
import { Link } from "react-router-dom";

const Navigation = ({ menuOpen, setMenuOpen }) => {
  const { categories } = useCategories(); 

  return (
    <nav className="p-2 sm:flex sm:items-center sm:justify-between ">
      {/* Wrapper för animation på små skärmar */}
      <div
        className={`overflow-hidden transition-all duration-300 sm:overflow-visible sm:transition-none ${
          menuOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col sm:flex-row sm:gap-4">
          <li>
            <Link 
              to="/news" 
              className="block p-2 hover:bg-gray-200 rounded sm:p-0"
              onClick={() => setMenuOpen(false)}
            >
              Nyheter
            </Link>
          </li>
          {categories.map((category) => (
            <li key={category.id}>
              <Link
                to={`/categories/${category.slug}`}
                className="block p-2 hover:bg-gray-200 rounded sm:p-0"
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