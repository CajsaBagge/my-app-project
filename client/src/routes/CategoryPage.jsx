import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import ProductGrid from "../components/ProductGrid";

const CategoryPage = () => {
  const { categorySlug } = useParams();
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState("");

  useEffect(() => {
    fetch(`/api/categories/${categorySlug}/products`)
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        if (data.length > 0) {
          setCategoryName(data[0].category_name);
        } else {
          setCategoryName(""); // töm rubriken om inga produkter
        }
      })
      .catch(err => console.error("Fel vid hämtning:", err));
  }, [categorySlug]);

  return (
    <div className="p-6 mt-10">
      {categoryName && (
        <h1 className="text-2xl font-bold mb-4 text-center">{categoryName}</h1>
      )}

      {products.length === 0 ? (
        <p className="text-center text-gray-500">Inga produkter i denna kategori.</p>
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  );
};

export default CategoryPage;
