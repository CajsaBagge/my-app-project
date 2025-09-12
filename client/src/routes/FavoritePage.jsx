import { useFavorites } from "../context/FavoritesContext";
import { Link } from "react-router-dom";
import LikeButton from "../components/LikeButton";
import AddToCartButton from "../components/AddToCartButton";

const FavoritePage = () => {

  const { favorites } = useFavorites();


  if (favorites.length === 0) {
    return <p className="text-center mt-10">Du har inga favoriter än!</p>;
  }



  return (
    <>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {favorites.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden relative">
            <Link to={`/products/${product.slug}`} state={product}>
              <img src={product.image_url} alt={product.name} className="w-full h-64 object-cover p-2" />
            </Link>
            <div className="flex justify-between m-2 items-center">
              <p>{product.name}</p>

            </div>
            <LikeButton product={product} />
             <AddToCartButton product = {product} />
          </div>
        ))}
      </div>
    </>
  );
}
export default FavoritePage;