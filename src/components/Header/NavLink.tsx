import Link from "next/link";

import { ArrowRight } from "lucide-react";

import styles from "./NavLink.module.css";

interface NavLinkProps {
  slug: string;
  text: string;
}

const NavLink = ({ slug, text }: NavLinkProps) => {
  return (
    <Link className={styles.navLink} href={`#${slug}`}>
      <span>{text}</span>
      <ArrowRight aria-hidden="true" />
    </Link>
  );
};

export default NavLink;
