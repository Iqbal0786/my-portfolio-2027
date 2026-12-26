import Blog from "./blog";
import Skills from "./skills";
import Header from "./header";
import ScrollReveals from "./scroll-reveals";
import Arches from "./arches";
import portfolio from "./portfolio.json";
import styles from "./page.module.css";

const notes = [
  {
    topic: "Performance",
    title: "From 1 second to under 500 ms",
    text: "At TheWebpatriot, I added Redis caching to Strapi REST APIs. Repeated requests could reuse a stored response, bringing response time below half a second. I also enabled Gzip through Strapi’s compression plugin. Caching reduced the work needed to prepare a response, while compression reduced the bytes sent over the network.",
  },
  {
    topic: "Strapi",
    title: "One Strapi page structure for multiple insurance products",
    text: "At CodeVyasa, the content team needed to publish new product pages independently. I used Strapi components for reusable blocks, Dynamic Zones to arrange them and collection types to organize the content. For comparison tables, I took a CKEditor 5 prototype into production so editors could manage complex rows and columns.",
  },
  {
    topic: "React",
    title: "When a component needs its own state",
    text: "Keep state close to the control that changes it. When two components need to agree, move the value to their nearest shared parent.",
  },
  {
    topic: "TypeScript",
    title: "Handling unexpected data at the API boundary",
    text: "Treat incoming JSON as unknown. Validate the fields the application needs before passing the result to a typed component.",
  },
  {
    topic: "CSS",
    title: "Why a grid column overflows on mobile",
    text: "A long string can force a grid track wider than its container. Set the track minimum to zero and allow unbroken text to wrap.",
  },
  {
    topic: "Testing",
    title: "Testing keyboard navigation through a form",
    text: "Start with the keyboard alone. Check the order of focus, submit an empty form and confirm that the first error is easy to locate.",
  },
  {
    topic: "Node.js",
    title: "Keeping slow requests out of the critical path",
    text: "Measure each dependency separately. When two requests are independent, start both together and handle failures at the point where each result is used.",
  },
];

export default function Home() {
  const email = process.env.CONTACT_EMAIL || portfolio.email;
  return (
    <main id="top" className={styles.wrap}>
      <ScrollReveals />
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
        <div className={styles.workIntro} data-reveal>
          <h2>Selected <em>work</em></h2>
          <p>I build clean, user-friendly interfaces and web applications that solve real problems.</p>
        </div>
        <div className={styles.projects}>
          {portfolio.projects.map(project => (
            <article data-reveal key={project.title}>
              <img className={styles.visual} src={project.image} alt="" width="1254" height="627" loading="lazy" />
              <div className={styles.story}>
                <h3>{project.title}</h3>
                {project.mobileScore && (
                  <p className={styles.metrics}>
                    Lighthouse · <strong>{project.desktopScore}</strong> desktop · <strong>{project.mobileScore}</strong> mobile
                  </p>
                )}
                <p>{project.summary}</p>
                <p>{project.details}</p>
                <ul className={styles.technologies} aria-label="Core technologies" role="list">
                  {project.technologies.map(technology => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                {project.liveUrl && (
                  <a className={styles.button} href={project.liveUrl} aria-label={`View live project: ${project.title}`}>
                    View live project<span aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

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

      <section id="experience" className={styles.career}>
        <div className={styles.careerIntro}>
          <h2 data-reveal>Work <em>experience</em></h2>
          <button className={styles.cv} type="button" disabled>Download CV ↓</button>
        </div>
        <ol className={styles.timeline}>
          {portfolio.experience.map(job => (
            <li key={job.company}>
              <div data-reveal>
                <p className={styles.caption}>{job.dates}</p>
                <h3>{job.company}</h3>
                <p className={styles.role}>{job.role} · {job.city}</p>
                <p>{job.details[0]}</p>
                <details>
                  <summary>More about this role</summary>
                  {job.details.slice(1).map(detail => <p key={detail}>{detail}</p>)}
                </details>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Skills />

      <section id="blog" className={styles.section}>
        <Blog notes={notes} />
      </section>

      <footer id="contact" className={styles.footer}>
        <h2 data-reveal>Let’s <em>talk.</em></h2>
        <a data-reveal className={styles.email} href={"mailto:" + email}>{email} ↗</a>
        <nav data-reveal aria-label="Contact">
          <a href={"https://" + portfolio.linkedin}>LinkedIn ↗</a>
          <a href={"https://" + portfolio.github}>GitHub ↗</a>
          <a href="#top">Back to top ↑</a>
        </nav>
      </footer>
    </main>
  );
}
