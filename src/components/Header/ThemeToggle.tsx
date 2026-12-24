import { useSyncExternalStore } from "react";

import { Moon, Sun } from "lucide-react";

import styles from "./control.module.css";

const suscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });

  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onSystemChange = () => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {}
    if (!saved) {
      document.documentElement.dataset.theme = media.matches ? "dark" : "light";
    }
  };
  media.addEventListener("change", onSystemChange);

  return () => {
    observer.disconnect();
    media.removeEventListener("change", onSystemChange);
  };
};
const getTheme = () => document.documentElement.dataset.theme;
const getServerTheme = () => undefined;

const setTheme = (theme: "light" | "dark") => {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {}
};

const ThemeToggle = () => {
  const theme = useSyncExternalStore(suscribe, getTheme, getServerTheme);

  return (
    <div className={styles.controlContainer}>
      <button
        className={styles.control}
        title="Modo Claro"
        onClick={() => setTheme("light")}
        aria-pressed={theme === "light"}
      >
        <Sun />
      </button>
      <button
        className={styles.control}
        title="Modo Oscuro"
        onClick={() => setTheme("dark")}
        aria-pressed={theme === "dark"}
      >
        <Moon />
      </button>
    </div>
  );
};

export default ThemeToggle;
