import Image from "next/image";
import { getProject } from "@/content/projects";
import styles from "./ProjectEvidence.module.css";

type EvidenceSlug = "ladybug" | "personal-ai-digest" | "deep";

/** Deep's desk clock, as it fills a wide screen between blocks. */
function DeepCapture() {
  const cover = getProject("deep")?.cover;
  if (!cover) return null;
  return (
    <figure className={`${styles.frame} ${styles.deep}`}>
      <figcaption className={styles.caption}>Deep’s desk clock between blocks, on its sample journal</figcaption>
      <Image className={styles.display} src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} sizes="(max-width: 860px) 88vw, 560px" />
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
