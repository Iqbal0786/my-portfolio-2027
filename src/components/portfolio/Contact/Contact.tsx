import portfolio from "@/content/portfolio.json";
import styles from "./Contact.module.css";

export default function Contact() {
  const email = process.env.CONTACT_EMAIL || portfolio.email;
  return (
    <footer id="contact" className={styles.footer}>
      <h2 data-reveal>Let’s <em>talk.</em></h2>
      <a data-reveal className={styles.email} href={"mailto:" + email}>{email} ↗</a>
      <nav data-reveal aria-label="Contact">
        <a href={"https://" + portfolio.linkedin}>LinkedIn ↗</a>
        <a href={"https://" + portfolio.github}>GitHub ↗</a>
        <a href="#top">Back to top ↑</a>
      </nav>
    </footer>
  );
}
