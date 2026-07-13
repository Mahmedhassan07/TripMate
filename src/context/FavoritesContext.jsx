import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const { currentUser } = useAuth();
  const storageKey = currentUser ? `favorites_${currentUser.id}` : null;

  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (!storageKey) {
      setFavorites([]);
      return;
    }
    const stored = localStorage.getItem(storageKey);
    setFavorites(stored ? JSON.parse(stored) : []);
  }, [storageKey]);

  useEffect(() => {
    if (storageKey) {
      localStorage.setItem(storageKey, JSON.stringify(favorites));
    }
  }, [favorites, storageKey]);

  const isFavorite = (id) => favorites.some((fav) => fav.id === id);

  const toggleFavorite = (place) => {
    setFavorites((prev) =>
      prev.some((fav) => fav.id === place.id)
        ? prev.filter((fav) => fav.id !== place.id)
        : [...prev, place]
    );
  };

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}