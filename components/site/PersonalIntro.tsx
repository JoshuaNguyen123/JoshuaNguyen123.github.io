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
        <span className={styles.rest}>I build AI tools alongside the people who use them, and I’m as comfortable explaining the work as writing it. I’m a generalist at heart, into new technology, engineering of all kinds, the outdoors, and languages.</span>
      </p>
      <Link className={styles.link} href="/work/research-agent-platform/#edit-review"><span>See what I’m building now</span></Link>
    </>
  );
}
