import Header from "./Header/Header";
import Hero from "./Hero/Hero";
import SelectedWork from "./SelectedWork/SelectedWork";
import About from "./About/About";
import Experience from "./Experience/Experience";
import Skills from "./Skills/Skills";
import Blog from "./Blog/Blog";
import Contact from "./Contact/Contact";
import ScrollReveals from "./ScrollReveals";
import styles from "./Portfolio.module.css";

export default function Portfolio() {
  return (
    <main id="top" className={styles.wrap}>
      <ScrollReveals />
      <Header />
      <Hero />
      <SelectedWork />
      <About />
      <Experience />
      <Skills />
      <Blog />
      <Contact />
    </main>
  );
}
