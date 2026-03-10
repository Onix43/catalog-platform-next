import styles from "./CatalogGrid.module.css";

interface CatalogGridProps {
  children: React.ReactNode;
}

export default function CatalogGrid({ children }: CatalogGridProps) {
  return <ul className={styles.grid}>{children}</ul>;
}
