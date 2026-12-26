import portfolio from "@/content/portfolio.json";
import styles from "./SelectedWork.module.css";

export default function SelectedWork() {
  return (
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
  );
}
