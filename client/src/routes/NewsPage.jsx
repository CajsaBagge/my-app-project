import { useProducts } from "../context/ProductContext";
import { isNewProduct } from "../utils/dateUtils";
import ProductGrid from "../components/ProductGrid";

const NewsPage = () => {
  const { products } = useProducts();
  const newProducts = products.filter(p => isNewProduct(p.publish_date));

  return <ProductGrid products={newProducts} />;
};

export default NewsPage;