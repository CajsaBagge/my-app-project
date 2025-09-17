import { useProducts } from "../../context/ProductContext";
import { Link } from "react-router-dom";

const AdminProducts = () => {
  const { products, handleDelete } = useProducts();

  return (

    <div>
      <h1>Alla produkter</h1>
      <Link to="/admin/products/new">
        <button className="bg-blue-500 text-white p-2 rounded">
          Lägg till ny produkt
        </button>
      </Link>

      <table>
        <thead>
          <tr>
            <th>Namn</th>
            <th>SKU</th>
            <th>Pris</th>
            {/* soptunnan */}
            <th></th> 
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.sku}</td>
              <td>{product.price}</td>
              <td><button onClick={() => handleDelete(product.id)}>🗑️</button></td>
            </tr>
          ))}
        </tbody>
      </table>

         <Link to="/admin/categories">
        <button className="bg-yellow-900 p-2 rounded">
          Gå till kategorier
        </button>
      </Link>
    </div>
  );
};

export default AdminProducts;