import { useFavorites } from "../context/FavoritesContext";
import ProductGrid from "../components/ProductGrid";

const FavoritePage = () => {

  const { favorites } = useFavorites();

  return (

    <div className="mt-10 p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">
        Mina Favoriter
      </h1>

      <ProductGrid products={favorites} />;
    </div>
  )

};

export default FavoritePage;