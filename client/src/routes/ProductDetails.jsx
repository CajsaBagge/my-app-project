import { useParams } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import LikeButton from "../components/LikeButton";
import AddToCartButton from "../components/AddToCartButton";
import RelatedProductsCarousel from "../components/RelatedProductsCarousel";


const ProductDetails = () => {
  const { slug } = useParams();
  const { products } = useProducts();
  const product = products.find(p => p.slug === slug);

  if (!product) {
    return (
      <div className="text-center text-red-500 mt-10">
        ❌ Produkten hittades inte!
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-12 p-2 ">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Produktbild */}
        <div className="lg:w-1/2 h-80 lg:h-[500px] relative overflow-hidden rounded-xl">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover transform transition-transform duration-500 hover:scale-105"
          />

          {/* LikeButton i nedre högra hörnet */}
          <div className="absolute bottom-4 right-4 z-10">
            <LikeButton product={product} customColor="white" />
          </div>
        </div>

        
        <div className="lg:w-1/2 flex flex-col">
          <div>
            <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
            <p className="text-gray-900 mb-4">{product.brand}</p>
            <p className="text-2xl font-bold text-gray-600 mb-6">{product.price} SEK</p>
            <p className="text-gray-500 mb-6">{product.description}</p>
          </div>

          <div className="mt-4">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
       <RelatedProductsCarousel
        products={products}         
        currentProductId={product.id}
      />
    </div>
  );
};

export default ProductDetails;




