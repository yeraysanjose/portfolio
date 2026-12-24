import Link from "next/link";

import { ArrowRight } from "lucide-react";

import styles from "./NavLink.module.css";

interface NavLinkProps {
  slug: string;
  text: string;
  onClick: () => void;
}

const NavLink = ({ slug, text, onClick }: NavLinkProps) => {
  return (
    <Link className={styles.navLink} href={`#${slug}`} onClick={onClick}>
      <span>{text}</span>
      <ArrowRight aria-hidden="true" />
    </Link>
  );
};

export default NavLink;
