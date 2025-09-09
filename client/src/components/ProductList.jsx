import { useProducts } from "../context/ProductContext";
import { Link } from "react-router-dom";

const ProductList = () => {

  const {products} = useProducts();


  return (

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-12 gap-4 mx-2">
  {products.map((product) => (
    <div 
      key={product.id} 
      className="bg-white rounded-lg shadow-md overflow-hidden"
    >
      <Link to={`/products/${product.slug}`} state={product}>
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full max-w-xl h-auto p-2"
        />

        <div className="flex justify-between m-2">
          <p>{product.brand}</p>
          <p>{product.price} SEK</p>
        </div>

        <p className="ml-2 mb-8">{product.name}</p>
      </Link>
    </div>
  ))}
</div>
  )

}


export default ProductList;