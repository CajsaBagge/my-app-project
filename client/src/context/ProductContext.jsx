import { createContext, useContext, useEffect, useState } from "react";

const ProductContext = createContext();


export const ProductProvider = ({ children }) => {
  
  const [products, setProducts] = useState([]);

   useEffect(() => {
    fetch('/api/products') // Hämta produkter från servern
      .then(resp => resp.json())
      .then(data => {
        console.log("Hämtade produkter i App.js:", data);
        setProducts(data);
      })
      .catch(error => console.error("Error fetching products:", error));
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
    <ProductContext.Provider value={{ products, setProducts, handleDelete }}>
      {children}
    </ProductContext.Provider>
  );
}



export const useProducts = () => useContext(ProductContext);
