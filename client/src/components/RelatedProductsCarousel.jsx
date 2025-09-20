import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const RelatedProductsCarousel = ({ products, currentProductId }) => {
  // Filtrera bort produkten vi redan är på
  let filteredProducts = products.filter(p => p.id !== currentProductId);

  // Max 9 produkter
  filteredProducts = filteredProducts.slice(0, 9);

  // Dela upp i slides med 3 produkter per slide
  const slides = [];
  for (let i = 0; i < filteredProducts.length; i += 3) {
    slides.push(filteredProducts.slice(i, i + 3));
  }

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
  };

  // Auto-scroll var 5:e sekund
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  if (slides.length === 0) return null;

  return (
    <div className="hidden lg:block mt-16 max-w-screen-xl mx-auto px-4">
      <h2 className="text-2xl font-bold mb-6 text-center">Liknande produkter</h2>
      <div className="relative">
        {/* Prev-knapp */}
        <button
          onClick={prevSlide}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white p-4 rounded-full shadow-md hover:bg-gray-100 transition z-20"
        >
          &lt;
        </button>

        {/* Slides */}
        <div className="flex gap-4 overflow-hidden">
          {slides[currentSlide].map(product => (
            <div key={product.id} className="flex-1 bg-white border rounded-lg shadow-md p-3 hover:shadow-xl transition">
              <Link to={`/products/${product.slug}`} state={product}>
                <div className="w-full h-48 overflow-hidden rounded-md">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover transform transition duration-500 hover:scale-105"
                  />
                </div>
                <div className="mt-2 flex justify-between items-center">
                  <p className="text-gray-700 text-sm">{product.brand}</p>
                  <p className="text-gray-600  font-bold">{product.price} SEK</p>
                </div>
                <p className="mt-1 text-gray-800 font-medium">{product.name}</p>
              </Link>
            </div>
          ))}
        </div>

        {/* Next-knapp */}
        <button
          onClick={nextSlide}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white p-4 rounded-full shadow-md hover:bg-gray-100 transition z-20"
        >
          &gt;
        </button>
      </div>
    </div>
  );
};

export default RelatedProductsCarousel;
