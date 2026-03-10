import Link from "next/link";
import styles from "./CatalogTabs.module.css";

export default function CatalogTabs() {
  return (
    <ul className={styles.tabs}>
      <li className={styles.tab}>
        <Link href="catalog/cars">Cars</Link>
      </li>
      <li className={styles.tab}>
        <Link href="catalog/movies">Movies</Link>
      </li>
      <li className={styles.tab}>
        <Link href="catalog/songs">Songs</Link>
      </li>
      <li className={styles.tab}>
        <Link href="catalog/students">Students</Link>
      </li>
      <li className={styles.tab}>
        <Link href="catalog/lessons">Lessons</Link>
      </li>
    </ul>
  );
}
