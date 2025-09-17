import { useCategories } from "../../context/CategoryContext";
import { Link } from "react-router-dom";

const AdminCategories = () => {
  const { categories, handleDelete } = useCategories();

  return (
    <div>
      <h1>Alla kategorier</h1>
      <Link to="/admin/categories/new">
        <button className="bg-blue-500 text-white p-2 rounded">
          Lägg till ny kategori
        </button>
      </Link>

      <table>
        <thead>
          <tr>
            <th>Namn</th>
            <th>Bild</th>
            {/* soptunnan */}
            <th></th> 
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <tr key={cat.id}>
              <td>{cat.name}</td>
              <td>
                <button onClick={() => handleDelete(cat.id)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
   <Link to="/admin/products">
        <button className="bg-blue-500 text-white p-2 rounded">
          Gå till produkter
        </button>
      </Link>

    </div>
  );
};

export default AdminCategories;