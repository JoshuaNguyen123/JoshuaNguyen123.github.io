import Link from "next/link";
import styles from "./PersonalIntro.module.css";

export function PersonalIntro() {
  return (
    <>
      <p className={styles.lead}>
        I build AI tools in Bozeman, Montana. My current project is a desktop research workspace where you can review an agent’s edits before they reach your files.
      </p>
      <Link className={styles.link} href="/work/research-agent-platform/#edit-review"><span>See how edit review works</span></Link>
    </>
  );
}
