import { useProducts } from "../context/ProductContext";
import { isNewProduct } from "../utils/dateUtils";
import { Link } from "react-router-dom";
import AddToCartButton from "../components/AddToCartButton";
import LikeButton from "../components/LikeButton";

const NewsPage = () => {

  const { products } = useProducts();

  const newProducts = products.filter(product => isNewProduct(product.publish_date));


  return (
   
    <div>
  {newProducts.map((product) => (
    <div key={product.id} className="relative bg-white rounded-lg shadow-md overflow-hidden">
      <Link to={`/products/${product.slug}`} state={product}>
        <img src={product.image_url} alt={product.name} className="w-full h-auto p-2" />
        
        <div className="flex justify-between m-2">
          <p>{product.brand}</p>
          <p>{product.price} SEK</p>
        </div>
        <p className="ml-2 mb-8">{product.name}</p>
      </Link>
      <LikeButton product={product} />
       <AddToCartButton product = {product} />
    </div>
  ))}
</div>
  );
}
export default NewsPage;