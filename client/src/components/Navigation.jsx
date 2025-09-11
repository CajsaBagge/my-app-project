import { useCategories } from "../context/CategoryContext";
import { Link } from "react-router-dom";

const Navigation = () => {
  const { categories } = useCategories(); 

  return (
    <nav>
      <ul>
        <li>
          <Link to="/news">Nyheter</Link>
        </li>
         <li>
          <Link to="/favorites">Favoriter</Link>
        </li>
        {categories.map((category) => (
          <li key={category.id}>
            <Link to={`/categories/${category.slug}`}>{category.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;