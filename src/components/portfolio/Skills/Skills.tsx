import { skillRows } from "@/content/skills";
import Ribbon from "./Ribbon";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <section id="skills" className={styles.skills} aria-labelledby="skills-heading">
      <h2 data-reveal id="skills-heading">Technical <em>skills</em></h2>
      {skillRows.map(({ label, skills }, index) => (
        <Ribbon key={label} label={label} skills={skills} index={index} />
      ))}
    </section>
  );
}
