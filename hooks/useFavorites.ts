import { FavoriteItem } from "@/types/user";
import { useEffect, useState } from "react";

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>(() => {
    if (typeof window === "undefined") return [];
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (item: FavoriteItem) => {
    setFavorites((prev) => [...prev, item]);
  };
  const removeFavorite = (id: string | number) => {
    setFavorites((prev) => prev.filter((fav) => fav.id !== id));
  };

  const isFavorite = (id: string | number) => {
    return favorites.some((fav) => fav.id === id);
  };

  return { favorites, addFavorite, removeFavorite, isFavorite };
}
