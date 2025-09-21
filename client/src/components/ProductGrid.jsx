import { Link } from "react-router-dom";
import LikeButton from "./LikeButton";
import AddToCartButton from "./AddToCartButton";

const ProductGrid = ({ products }) => {

  if (!products || products.length === 0) {
    return <p className="text-center mt-10 text-gray-700">Inga produkter hittades.</p>;
  }

   const now = new Date();
  const visibleProducts = products.filter(
    (p) => new Date(p.publish_date) <= now
  );

    if (visibleProducts.length === 0) {
    return <p className="text-center mt-10 text-gray-700">Inga produkter är tillgängliga just nu.</p>;
  }


  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-12 gap-6 px-4 lg:px-16">
      {visibleProducts.map(product => (
        <div
          key={product.id}
          className="relative border border-gray-200 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 bg-white flex flex-col"
        >

          {product.isNew && (
            <div className="absolute top-3 left-3 z-10 px-4 py-1 rounded-full text-sm font-semibold
                  bg-gradient-to-r from-purple-500 to-purple-400 text-white shadow-md
                  backdrop-blur-sm">
              Nyhet!
            </div>
          )}

          <Link to={`/products/${product.slug}`} state={product} className="flex-1">
            {/* Bild */}
            <div className="relative w-full h-64 overflow-hidden rounded-t-xl">
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />


              <div className="absolute bottom-2 right-2 z-10">
                <LikeButton product={product} />
              </div>
            </div>


            <div className=" p-4 flex flex-col  justify-between h-24">
              <div>
                <p className="text-xl font-bold text-gray-900">{product.name}</p>
              </div>
              <div className="flex flex-row justify-between">
              <p className="text-gray-600 text-lg">{product.brand}</p>
              <p className="text-gray-600 text-lg ">{product.price} SEK</p>
            </div>
            </div>
          </Link>

          <div className="flex justify-around p-3 ">
            <AddToCartButton product={product} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
