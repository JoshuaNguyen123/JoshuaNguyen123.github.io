import Link from "next/link";
import styles from "./PersonalIntro.module.css";

/**
 * The cover line continues the greeting in the same italic, then drops to
 * reading size for what I am building now and the way into it.
 */
export function PersonalIntro() {
  return (
    <>
      <p className={styles.lead}>
        <span className={styles.first}>I build AI tools in Bozeman, Montana.</span>{" "}
        <span className={styles.rest}>My current project is a desktop research workspace where you can review an agent’s edits before they reach your files.</span>
      </p>
      <Link className={styles.link} href="/work/research-agent-platform/#edit-review"><span>See how edit review works</span></Link>
    </>
  );
}
