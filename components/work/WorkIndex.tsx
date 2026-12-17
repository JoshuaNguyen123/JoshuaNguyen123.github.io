import bands from "@/components/site/bands.module.css";
import Image from "next/image";
import { photoCredit, projectPlates } from "@/content/plates";
import type { Project } from "@/content/projects";
import styles from "./WorkIndex.module.css";

export type FeaturedProject = Pick<Project, "slug" | "title" | "tagline" | "discipline"> &
  NonNullable<Project["feature"]>;

/** The lead story also shows the thing itself: a real capture of an edit waiting for review. */
function ReviewCapture() {
  return (
    <figure className={styles.reviewCapture}>
      <Image
        src="/projects/research-edit-review.webp"
        alt="A proposed correction to the demo note Committee minutes, with the original text struck through and Accept and Reject controls below it"
        width={668}
        height={240}
        sizes="(max-width: 760px) 90vw, 40vw"
      />
      <figcaption>Inline edit review in the desktop app. The file still holds the original text.</figcaption>
    </figure>
  );
}

/**
 * "In this issue": the three lead projects, each under a photograph. The first
 * runs the width of the page; the other two share a row.
 */
export function WorkIndex({ projects }: { projects: FeaturedProject[] }) {
  return (
    <section className={`${bands.band} night`} id="work" aria-labelledby="work-title">
      <header className={styles.head}>
        <h2 className={bands.title} id="work-title">In this issue</h2>
        <p>Every project is written up as a story: what it does, how the pieces connect, and what was hard.</p>
      </header>
      <div className={styles.stories}>
        {projects.map((project, index) => {
          const plate = projectPlates[project.slug];
          const lead = index === 0;
          return (
            <article key={project.slug} id={`project-${project.slug}`} className={lead ? `${styles.story} ${styles.lead}` : styles.story} aria-labelledby={`project-${project.slug}-title`}>
              {plate ? (
                <a className={styles.plate} data-project={project.slug} href={`/work/${project.slug}/`} aria-label={`See the ${project.title} case study`}>
                  <Image src={plate.src} alt={plate.alt} width={plate.width} height={plate.height} sizes={lead ? "(max-width: 860px) 92vw, 56vw" : "(max-width: 860px) 92vw, 45vw"} />
                </a>
              ) : null}
              <div className={styles.text}>
                <p className={styles.number}>No. {String(index + 1).padStart(2, "0")}</p>
                <h3 className={styles.title} id={`project-${project.slug}-title`}>
                  <a href={`/work/${project.slug}/`}>{project.title}</a>
                </h3>
                <p className={styles.summary}>{project.tagline}.</p>
                <ul className={styles.highlights}>
                  {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
                {lead ? <ReviewCapture /> : null}
                <a className={bands.cta} href={`/work/${project.slug}/`} aria-label={`${project.title} case study`}>Read the case study</a>
              </div>
            </article>
          );
        })}
      </div>
      <p className={styles.credit}>Photographs: {photoCredit}</p>
    </section>
  );
}
