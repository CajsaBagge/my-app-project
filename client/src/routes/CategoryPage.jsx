import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import LikeButton from "../components/LikeButton";
import AddToCartButton from "../components/AddToCartButton";

const CategoryPage = () => {
  const { categorySlug } = useParams();
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState("");

  useEffect(() => {
    fetch(`/api/categories/${categorySlug}/products`)
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        if (data.length > 0) setCategoryName(data[0].category_name);
      });
  }, [categorySlug]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{categoryName}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="border rounded-lg shadow p-4 flex flex-col items-center"
          >
            <Link to={`/products/${product.slug}`} state={product}>
            <img 
              src={product.image_url} 
              alt={product.name} 
              className="w-full h-48 object-cover rounded mb-4"
            />
            <h2 className="text-lg font-semibold">{product.name}</h2>
            <p className="text-gray-700">{product.price} kr</p>
          </Link>

           <LikeButton product={product} />
            <AddToCartButton product = {product} />

          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
