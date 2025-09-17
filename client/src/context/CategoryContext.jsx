import { createContext, useContext, useEffect, useState } from "react";

const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);

  // Hämta alla kategorier
  const fetchCategories = () => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Error fetching categories:", err));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
      if (res.ok) {
        setCategories(categories.filter((cat) => cat.id !== id));
      } else {
        console.error("Failed to delete category");
      }
    } catch (error) {
      console.error(error);
    }
  };

  // Lägg till kategori
const addCategory = async (formData) => {
  try {
    const res = await fetch("/api/categories", {
      method: "POST",
      body: formData, // FormData eftersom vi skickar fil
    });
    if (res.ok) {
      await res.json(); // vi kan antingen ignorera returvärdet
      fetchCategories(); // hämta uppdaterad lista
    } else {
      console.error("Failed to add category");
    }
  } catch (error) {
    console.error(error);
  }
};

  return (
    <CategoryContext.Provider value={{ categories, handleDelete, addCategory }}>
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategories = () => useContext(CategoryContext);