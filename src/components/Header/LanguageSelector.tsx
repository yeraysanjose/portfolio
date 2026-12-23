import Link from "next/link";
import styles from "./control.module.css";

const LanguageSelector = () => {
  return (
    <div className={styles.controlContainer}>
      <Link
        className={`${styles.control} ${styles.selected}`}
        href="/es"
        aria-current="true"
        title="Español"
      >
        ES
      </Link>
      <span
        className={`${styles.control} ${styles.disabled}`}
        aria-disabled="true"
        title="Próximamente"
      >
        EN
      </span>
    </div>
  );
};

export default LanguageSelector;
