import { createContext, useContext, useState } from "react";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  function addToFavorites(post) {
    setFavorites((prevFavorites) => {
      const exists = prevFavorites.find((item) => item.id === post.id);

      if (exists) {
        return prevFavorites;
      }

      return [...prevFavorites, post];
    });
  }

  function removeFromFavorites(id) {
  setFavorites((prevFavorites) =>
    prevFavorites.filter((item) => item.id !== id)
  );
}

  return (
    <FavoritesContext.Provider value={{ favorites, addToFavorites, removeFromFavorites}}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}