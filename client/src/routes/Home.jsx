import { useProducts } from "../context/ProductContext";
import { isNewProduct } from "../utils/dateUtils";
import ProductGrid from "../components/ProductGrid";

const Home = () => {
  const { products } = useProducts();

  const sortedProducts = [...products].sort(
    (a, b) => new Date(b.publish_date) - new Date(a.publish_date)
  );

  const displayedProducts = sortedProducts.slice(0, 8).map(p => ({
    ...p,
    isNew: isNewProduct(p.publish_date)
  }));

  return <ProductGrid products={displayedProducts} />;
}

export default Home;