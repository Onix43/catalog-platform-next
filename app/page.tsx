import Button from "@/components/ui/Button/Button";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div>
      <main className={styles.hero}>
        <h1 className={styles.title}>Catalog Platform App</h1>
        <p className={styles.subtitle}>Browse thousands of items</p>
        <Button buttonLink="/catalog" buttonText="Explore Catalog" />
      </main>
    </div>
  );
}
