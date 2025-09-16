import { Link } from "react-router-dom";
import LikeButton from "./LikeButton";
import AddToCartButton from "./AddToCartButton";

const ProductGrid = ({ products }) => {
  if (!products || products.length === 0) {
    return <p className="text-center mt-10">Inga produkter hittades.</p>;
  }

  return (
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-12 gap-4 mx-2">
      {products.map(product => (
        <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden relative">
          {product.isNew && (
            <div className="absolute top-2 left-2 bg-purple-500 text-white px-2 py-1 rounded-lg text-sm">
              Nyheter!
            </div>
          )}
          <Link to={`/products/${product.slug}`} state={product}>
            <img src={product.image_url} alt={product.name} className="w-full max-w-xl h-auto p-2" />
            <div className="flex justify-between m-2">
              <p>{product.brand}</p>
              <p>{product.price} SEK</p>
            </div>
            <p className="ml-2 mb-8">{product.name}</p>
          </Link>
          <LikeButton product={product} />
          <AddToCartButton product={product} />
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;