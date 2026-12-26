import portfolio from "@/content/portfolio.json";
import StickyHeader from "./StickyHeader";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <StickyHeader>
      <a href="#top" className={styles.logo} aria-label="Mohammad Iqbal home">
        <span className={styles.monogram} aria-hidden="true" />
        <span>{portfolio.name}</span>
      </a>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#blog">Blog</a>
      </nav>
      <a href="#contact" className={styles.contact}>Contact<span aria-hidden="true" /></a>
    </StickyHeader>
  );
}
