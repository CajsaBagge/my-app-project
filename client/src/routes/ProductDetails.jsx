import { useParams } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import LikeButton from "../components/LikeButton";
import AddToCartButton from "../components/AddToCartButton";

const ProductDetails = () => {
  const { slug } = useParams();          
  const { products } = useProducts();    
  const product = products.find(p => p.slug === slug);

  if (!product) {
    return (
      <div className="text-center text-red-500 mt-10">
        ❌ Produkten hittades inte!
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-12 p-6 bg-white rounded-lg shadow-lg">
      <img
        src={product.image_url}
        alt={product.name}
        className="w-full h-80 object-cover rounded-md mb-6"
      />
      <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
      <p className="text-gray-600 mb-4">{product.brand}</p>
      <p className="text-lg font-semibold text-pink-600 mb-6">{product.price} SEK</p>
      <p className="text-gray-700">{product.description}</p>
      
     <LikeButton product={product} />
     <AddToCartButton product = {product} />
    </div>
  );
};

export default ProductDetails;


