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

  return (
    <ProductContext.Provider value={{ products, setProducts }}>
      {children}
    </ProductContext.Provider>
  );
}



export const useProducts = () => useContext(ProductContext);
