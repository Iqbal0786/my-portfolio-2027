import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <p className={styles.intro}>Full Stack Developer · From UI to API</p>
        <h1>
          <span>I build web apps</span>
          that feel fast<br />from the<br /><em>first click.</em>
        </h1>
        <div className={styles.actions}>
          <a className={styles.button} href="#work">Explore work<span aria-hidden="true" /></a>
          <button className={styles.button} type="button" disabled>Download CV<span aria-hidden="true" /></button>
        </div>
      </div>
      <img className={styles.art} width="627" height="627" alt="" fetchPriority="high" src="/full-stack.webp" />
    </section>
  );
}
