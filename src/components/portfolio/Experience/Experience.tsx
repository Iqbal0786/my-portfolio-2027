import portfolio from "@/content/portfolio.json";
import Timeline from "./Timeline";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section id="experience" className={styles.career}>
      <div className={styles.careerIntro}>
        <h2 data-reveal>Work <em>experience</em></h2>
        <button className={styles.cv} type="button" disabled>Download CV ↓</button>
      </div>
      <Timeline>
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
      </Timeline>
    </section>
  );
}
