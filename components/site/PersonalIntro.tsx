import Link from "next/link";
import styles from "./PersonalIntro.module.css";

/**
 * The greeting's second line names the job. Under it: how I do that job, the
 * wider interests, and the way into the current project.
 */
export function PersonalIntro() {
  return (
    <>
      <p>
        <span className={styles.first}>I’m a forward-deployed engineer.</span>
        <span className={styles.rest}>I build AI tools alongside the people who use them. My strength is communication: understanding what people need and explaining the technical side in plain terms. I’m a generalist at heart, into technology, engineering, the outdoors, and languages, spoken and programming.</span>
      </p>
      <Link className={styles.link} href="/work/research-agent-platform/#edit-review"><span>See what I’m building now</span></Link>
    </>
  );
}
