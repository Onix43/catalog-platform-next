import Link from "next/link";
import styles from "./Button.module.css";

interface ButtonProps {
  buttonLink?: string;
  buttonText: string;
  handleClick?: () => void;
}

export default function Button({
  buttonLink,
  buttonText,
  handleClick,
}: ButtonProps) {
  return (
    <>
      {buttonLink ? (
        <Link href={buttonLink}>
          <button className={styles.button}>{buttonText}</button>
        </Link>
      ) : (
        <button className={styles.button} onClick={handleClick}>
          {buttonText}
        </button>
      )}
    </>
  );
}
