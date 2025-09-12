import { useProducts } from "../context/ProductContext";
import { Link } from "react-router-dom";
import { isNewProduct } from "../utils/dateUtils";
import LikeButton from "./LikeButton";
import AddToCartButton from "./AddToCartButton";

const ProductList = () => {

  const { products } = useProducts();

  const filteredProducts = products;

  const isFilteredProducts = [...filteredProducts];

  isFilteredProducts.sort((a, b) => {
    return new Date(b.publish_date) - new Date(a.publish_date);
  });
  const limitedProducts = isFilteredProducts.slice(0, 8)


  return (

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-12 gap-4 mx-2">
      {limitedProducts.map((product) => (
        <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden relative">
          {isNewProduct(product.publish_date) && (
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
          <div>
            <LikeButton product={product} />
            <AddToCartButton product = {product} />
          </div>
        </div>
      ))}
    </div>
  )

}


export default ProductList;