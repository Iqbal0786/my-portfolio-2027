import portfolio from "@/content/portfolio.json";
import Arches from "./Arches";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-heading">
      <div data-reveal className={styles.aboutMark}>
        <Arches />
        <img src="/monogram.png" width="43" height="33" alt="" />
        <h2 id="about-heading">About <em>me</em></h2>
        <p>{portfolio.location}</p>
      </div>
      <div data-reveal className={styles.aboutCopy}>
        <p className={styles.story}>
          I’m {portfolio.name}, a full-stack developer with a <em>frontend focus.</em>
        </p>
        <p>
          I build fast, search-friendly websites with React, Next.js and TypeScript.
          I also work on the tools people use to keep those sites up to date.
        </p>
        <p>
          At CodeVyasa, I built reusable Strapi components so editors could put together
          insurance product pages, update comparison tables and publish changes on their own.
        </p>
        <a className={styles.experienceLink} href="#experience">Work experience ↓</a>
      </div>
    </section>
  );
}
