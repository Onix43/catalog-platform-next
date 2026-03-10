import styles from "./SearchBar.module.css";

interface SearchBarProps {
  setQuery: (value: string) => void;
}

export default function SearchBar({ setQuery }: SearchBarProps) {
  return (
    <div className={styles.wrapper}>
      <input
        type="text"
        className={styles.input}
        onChange={(event) => setQuery(event.target.value)}
      />
    </div>
  );
}
