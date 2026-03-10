"use client";

import { useFavorites } from "@/hooks/useFavorites";
import styles from "./Dashboard.module.css";
import { useEffect, useState } from "react";

export default function DashBoard() {
  const { favorites } = useFavorites();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const set = () => setMounted(true);
    set();
  }, []);
  const displayFavorites = mounted ? favorites : [];

  return (
    <div className={styles.container}>
      <section className={styles.section}>
        <h1 className={styles.sectionTitle}>My favorites ❤</h1>
        <div className={styles.grid}>
          <div className={styles.category}>
            <h3>Cars</h3>
            <ul>
              {displayFavorites.length > 0
                ? displayFavorites.map(
                    (fav) =>
                      fav.type === "car" && <li key={fav.id}>{fav.title}</li>,
                  )
                : mounted && <li>No favorites yet</li>}
            </ul>
          </div>
          <div className={styles.category}>
            <h3>Songs</h3>
            <ul>
              {displayFavorites.length > 0
                ? displayFavorites.map(
                    (fav) =>
                      fav.type === "song" && <li key={fav.id}>{fav.title}</li>,
                  )
                : mounted && <li>No favorites yet</li>}
            </ul>
          </div>
          <div className={styles.category}>
            <h3>Movies</h3>
            <ul>
              {displayFavorites.length > 0
                ? displayFavorites.map(
                    (fav) =>
                      fav.type === "movie" && <li key={fav.id}>{fav.title}</li>,
                  )
                : mounted && <li>No favorites yet</li>}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
