import { createContext, useContext, useState } from "react";
import { useAuth } from "./AuthContext";
import { useEffect } from "react";
import { useCallback } from "react";

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);


const getFavorites = useCallback(async () => {
  if (!user) return [];
  const resp = await fetch(`/api/favorites/${user.id}`);
  const data = await resp.json();
  return data;
}, [user]);

useEffect(() => {
  const fetchFavorites = async () => {
    const data = await getFavorites();
    setFavorites(data);
  };
  fetchFavorites();
}, [getFavorites]); 

const addFavorite = async (productId) => {
  if (!user) return;

  const resp = await fetch("/api/favorites", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customerId: user.id, productId }),
  });

  const data = await resp.json();
  if (!resp.ok) throw new Error(data.error || "Något gick fel");

  setFavorites(prev => [...prev, data]);
};

const removeFavorite = async (productId) => {
  if (!user) return;
   
  const resp = await fetch("/api/favorites", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customerId: user.id, productId })
  })

   const data = await resp.json();
  if (!resp.ok) throw new Error(data.error || "Något gick fel");

  setFavorites(prev => prev.filter(fav => fav.id !== productId));
}

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite}}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);