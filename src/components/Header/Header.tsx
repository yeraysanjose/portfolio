"use client";

import { useState } from "react";

import Brand from "@/components/Header/Brand";
import NavLinks from "@/components/Header/NavLinks";
import MenuButton from "@/components/Header/MenuButton";
import HeaderSettings from "@/components/Header/HeaderSettings";
import Container from "@/components/Container/Container";

import styles from "./Header.module.css";

const Header = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <header className={styles.header}>
      <Container className={styles.container}>
        <div className={styles.brandContainer}>
          <Brand />
        </div>

        <div className={styles.menuButton}>
        <MenuButton isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
        </div>

        <div className={`${styles.menuContainer} ${isOpen && styles.menuOpen}`}>
          <NavLinks />
          <HeaderSettings />
          Svg
        </div>
      </Container>
    </header>
  );
};

export default Header;
