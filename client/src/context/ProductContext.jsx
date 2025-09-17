import { createContext, useContext, useEffect, useState } from "react";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  // Funktion för att hämta produkter
  const fetchProducts = async () => {
    try {
      const resp = await fetch("/api/products");
      const data = await resp.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  // Hämta produkter första gången
  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (productId) => {
    try {
      const resp = await fetch(`/api/products/${productId}`, { method: "DELETE" });
      if (resp.ok) {
        setProducts(prev => prev.filter(p => p.id !== productId));
      } else {
        console.error("Misslyckades med att radera produkten");
      }
    } catch (err) {
      console.error("Fel vid radering:", err);
    }
  };

  return (
    <ProductContext.Provider value={{ products, setProducts, fetchProducts, handleDelete }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);