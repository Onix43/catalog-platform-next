import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link href="/">Logo</Link>
      </div>
      <nav className={styles.nav}>
        <ul>
          <li>
            <Link href="/catalog" className={styles.link}>
              Catalog
            </Link>
          </li>
          <li>
            <Link href="/dashboard" className={styles.link}>
              Dashboard
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
