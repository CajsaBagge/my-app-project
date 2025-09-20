import { useProducts } from "../context/ProductContext";
import { isNewProduct } from "../utils/dateUtils";
import ProductGrid from "../components/ProductGrid";

const NewsPage = () => {
  const { products } = useProducts();
  const newProducts = products.filter(p => isNewProduct(p.publish_date));

  return (
    <div className="mt-10 p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">
        Nyheter
      </h1>
      <ProductGrid products={newProducts} />;
    </div>
  )
};

export default NewsPage;