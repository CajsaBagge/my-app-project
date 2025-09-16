import { useFavorites } from "../context/FavoritesContext";
import ProductGrid from "../components/ProductGrid";

const FavoritePage = () => {
  
  const { favorites } = useFavorites();

  return <ProductGrid products={favorites} />;
};

export default FavoritePage;