import { Moon, Sun } from "lucide-react";
import styles from "./control.module.css";

const ThemeToggle = () => {
  return (
    <div className={styles.controlContainer}>
      <button className={styles.control} title="Modo Claro">
        <Sun />
      </button>
      <button className={styles.control} title="Modo Oscuro">
        <Moon />
      </button>
    </div>
  );
};

export default ThemeToggle;
