import { Menu, X } from "lucide-react";

import styles from "./MenuButton.module.css";

interface MenuButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

const MenuButton = ({ isOpen, onClick }: MenuButtonProps) => {
  return (
    <button
      className={`${styles.menuButton} ${isOpen ? styles.menuOpen : styles.menuClose}`}
      onClick={onClick}
    >
      {isOpen ? <X /> : <Menu />}
    </button>
  );
};

export default MenuButton;
