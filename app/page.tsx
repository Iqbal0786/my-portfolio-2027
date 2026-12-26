import Skills from "./skills";
import Header from "./header";
import Arches from "./arches";
import portfolio from "./portfolio.json";
import styles from "./page.module.css";

const notes = [
  {
    title: "From one second to under 500 milliseconds",
    text: "At TheWebpatriot, I added Redis caching to Strapi REST APIs. Repeated requests could reuse a stored response, bringing response time below half a second. I also enabled Gzip through Strapi’s compression plugin. Caching reduced the work needed to prepare a response, while compression reduced the bytes sent over the network.",
  },
  {
    title: "One Strapi page structure for multiple insurance products",
    text: "At CodeVyasa, the content team needed to publish new product pages independently. I used Strapi components for reusable blocks, Dynamic Zones to arrange them and collection types to organize the content. For comparison tables, I took a CKEditor 5 prototype into production so editors could manage complex rows and columns.",
  },
];

export default function Home() {
  const email = process.env.CONTACT_EMAIL || portfolio.email;
  return (
    <main id="top" className={styles.wrap}>
      <Header>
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
      </Header>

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

      <section id="work" className={styles.section}>
        <h2>Selected <em>work</em></h2>
        <div className={styles.projects}>
          {portfolio.projects.map(project => (
            <article key={project.title}>
              {project.desktopScore ? (
                <div className={styles.score}>
                  <strong>{project.desktopScore}</strong>
                  Desktop Lighthouse performance
                </div>
              ) : (
                <div className={styles.timer} aria-hidden="true">
                  <span>29:59</span>
                </div>
              )}
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <details>
                <summary>Project details</summary>
                <p>{project.details}</p>
                <p><strong>Stack</strong> · {project.stack}</p>
              </details>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className={styles.about} aria-labelledby="about-heading">
        <div className={styles.aboutMark}>
          <Arches />
          <img src="/monogram.png" width="43" height="33" alt="" />
          <h2 id="about-heading">About <em>me</em></h2>
          <p>{portfolio.location}</p>
        </div>
        <div className={styles.aboutCopy}>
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

      <section id="experience" className={styles.career}>
        <div className={styles.careerIntro}>
          <h2>Work <em>experience</em></h2>
          <button className={styles.cv} type="button" disabled>Download CV ↓</button>
        </div>
        <ol className={styles.timeline}>
          {portfolio.experience.map(job => (
            <li key={job.company}>
              <p className={styles.caption}>{job.dates}</p>
              <h3>{job.company}</h3>
              <p className={styles.role}>{job.role} · {job.city}</p>
              <p>{job.details[0]}</p>
              <details>
                <summary>More about this role</summary>
                {job.details.slice(1).map(detail => <p key={detail}>{detail}</p>)}
              </details>
            </li>
          ))}
        </ol>
      </section>

      <Skills />

      <section id="blog" className={styles.section}>
        <h2>Blog <em>notes</em></h2>
        <div className={styles.notes}>
          {notes.map(note => (
            <article key={note.title}>
              <h3>{note.title}</h3>
              <p>{note.text}</p>
            </article>
          ))}
        </div>
      </section>

      <footer id="contact" className={styles.footer}>
        <h2>Let’s <em>talk.</em></h2>
        <a className={styles.email} href={"mailto:" + email}>{email} ↗</a>
        <nav aria-label="Contact">
          <a href={"https://" + portfolio.linkedin}>LinkedIn ↗</a>
          <a href={"https://" + portfolio.github}>GitHub ↗</a>
          <a href="#top">Back to top ↑</a>
        </nav>
      </footer>
    </main>
  );
}
