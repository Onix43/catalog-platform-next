import { Car, Movie, Song } from "@/types/catalog";
import styles from "./CatalogCard.module.css";
import Button from "@/components/ui/Button/Button";
import FavoriteButton from "@/components/ui/FavoriteButton/FavoriteButton";
import { useFavorites } from "@/hooks/useFavorites";
import { useEffect, useState } from "react";

interface CatalogCardProps {
  car?: Car;
  movie?: Movie;
  song?: Song;
}

export default function CatalogCard({ car, movie, song }: CatalogCardProps) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const set = () => setMounted(true);
    set();
  }, []);

  const item = car || movie || song;
  if (!item) return null;

  const itemId = item._id;
  const itemType = car ? "car" : movie ? "movie" : "song";

  const itemTitle = car
    ? `${car.make} ${car.model}`
    : movie
      ? movie.title
      : song?.title;

  const itemLink = car
    ? `/catalog/cars/${itemId}`
    : movie
      ? `/catalog/movies/${itemId}`
      : `/catalog/songs/${itemId}`;
  const isFav = mounted ? isFavorite(itemId) : false;

  const handleFavoriteClick = () => {
    if (isFav) {
      removeFavorite(itemId);
    } else {
      addFavorite({
        id: itemId,
        type: itemType,
        title: itemTitle || "Unknown",
      });
    }
  };

  return (
    <li className={styles.card}>
      <h2 className={styles.title}>{itemTitle}</h2>
      <div className={styles.actions}>
        <Button buttonLink={itemLink} buttonText="View Details" />
        <FavoriteButton onClick={handleFavoriteClick} isFavorite={isFav} />
      </div>
    </li>
  );
}
