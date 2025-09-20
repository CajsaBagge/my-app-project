import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";

const SearchPage = () => {
  const location = useLocation();

  // Hämta query-parametern från URL
  const params = new URLSearchParams(location.search);
  const query = params.get("query");

  const [results, setResults] = useState([]);

  // Hämta produkter från backend när query ändras
  useEffect(() => {
    if (!query) return;

    fetch(`/api/products?search=${query}`)
      .then(res => res.json())
      .then(data => setResults(data))
      .catch(err => console.error("Fel vid hämtning:", err));
  }, [query]);

  return (
    <div className="p-6 mt-10">
      <h1 className="text-2xl font-bold mb-4 text-center">
        Sökresultat för: "{query}"
      </h1>

      <p className="mb-4 text-center">{results.length} produkter hittades</p>

      <ProductGrid products={results} />
    </div>
  );
};

export default SearchPage;