import ThemeToggle from "@/components/Header/ThemeToggle";
import LanguageSelector from "@/components/Header/LanguageSelector";

import Divider from "@/components/Dividier/Divider";

import styles from "./HeaderSettings.module.css";

const HeaderSettings = () => {
  return (
    <div className={styles.headerSettingsContainer}>
      <LanguageSelector />

      <Divider orientation="vertical" size="18px" />

      <ThemeToggle />
    </div>
  );
};

export default HeaderSettings;
