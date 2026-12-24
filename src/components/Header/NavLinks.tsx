import NavLink from "@/components/Header/NavLink";

import styles from "./NavLinks.module.css";

interface NavLinksProp {
  onNavigate: () => void;
}

const NAV_LINKS = [
  {
    slug: "projects",
    text: "Proyectos",
  },
  {
    slug: "experience",
    text: "Experiencia",
  },
  {
    slug: "education",
    text: "Formación",
  },
  {
    slug: "contact",
    text: "Contacto",
  },
];

const NavLinks = ({ onNavigate }: NavLinksProp) => {
  return (
    <nav className={styles.navContainer}>
      <ul className={styles.navList}>
        {NAV_LINKS.map(({ slug, text }) => (
          <li key={slug}>
            <NavLink slug={slug} text={text} onClick={onNavigate} />
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavLinks;
