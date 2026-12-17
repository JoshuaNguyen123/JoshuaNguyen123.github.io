import Image from "next/image";
import { getProject } from "@/content/projects";
import styles from "./ProjectEvidence.module.css";

type EvidenceSlug = "ladybug" | "personal-ai-digest" | "deep";

/** Deep's two windows side by side: the day's list, and a block running. */
function DeepCapture() {
  const shots = getProject("deep")?.screens?.app.shots ?? [];
  return (
    <figure className={`${styles.frame} ${styles.deep}`}>
      <figcaption className={styles.caption}>Deep · Invented sample journal</figcaption>
      <div className={styles.windows}>
        {shots.map((shot) => (
          <Image key={shot.src} src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 860px) 42vw, 250px" />
        ))}
      </div>
    </figure>
  );
}

function LadybugCapture() {
  return (
    <figure className={`${styles.frame} ${styles.ladybug}`}>
      <figcaption className={styles.caption}>Ladybug simulator · Demo data</figcaption>
      <Image
        className={styles.simulator}
        src="/projects/ladybug-simulator.webp"
        alt="Two screens in the Ladybug simulator. One partner reviews a shared trail note. After they keep it, the other partner sees the first sprout in their shared garden."
        width={1100}
        height={778}
        sizes="(max-width: 860px) 88vw, 590px"
      />
    </figure>
  );
}

function DigestExample() {
  return (
    <figure className={`${styles.frame} ${styles.digest}`}>
      <figcaption className={styles.caption}>From the email renderer’s sample lesson</figcaption>
      <div className={styles.letter}>
        <p className={styles.masthead}>Personal AI Digest</p>
        <p className={styles.subject}>Bias-Variance Tradeoff</p>
        <p className={styles.lesson}>
          Expected squared prediction error splits into systematic error, estimator instability, and noise.
        </p>
        <p className={styles.citation}>Further reading · scikit-learn’s bias-variance decomposition example</p>
      </div>
    </figure>
  );
}

export function ProjectEvidence({ slug }: { slug: EvidenceSlug }) {
  if (slug === "deep") return <DeepCapture />;
  return slug === "ladybug" ? <LadybugCapture /> : <DigestExample />;
}
