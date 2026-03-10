import styles from "./FavoriteButton.module.css";

interface FavoriteButtonProps {
  onClick: () => void;
  isFavorite: boolean;
}

export default function FavoriteButton({
  onClick,
  isFavorite,
}: FavoriteButtonProps) {
  return (
    <button className={styles.button} onClick={onClick}>
      {isFavorite ? "🤍 Remove" : "❤️ Favorite"}
    </button>
  );
}
