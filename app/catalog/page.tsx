import CatalogTabs from "@/components/catalog/CatalogTabs/CatalogTabs";
import styles from "./Catalog.module.css";

export default function Catalog() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>Catalog</h1>
      <CatalogTabs />
    </section>
  );
}
