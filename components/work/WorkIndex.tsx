import bands from "@/components/site/bands.module.css";
import type { Project } from "@/content/projects";
import { EditReviewFigure } from "./EditReviewFigure";
import { ProjectEvidence } from "./ProjectEvidence";
import styles from "./WorkIndex.module.css";

export type FeaturedProject = Pick<Project, "slug" | "title" | "tagline" | "discipline"> &
  NonNullable<Project["feature"]>;

/**
 * Each lead project is pictured by the thing itself. The research workspace
 * gets its review step as a working example; the other two get a capture.
 */
function StoryPicture({ project }: { project: FeaturedProject }) {
  if (project.slug === "research-agent-platform") {
    return (
      <div className={styles.picture} data-project={project.slug}>
        <EditReviewFigure />
        <p className={styles.pictureNote}>The review step from the desktop app, with a demo note. Accept or reject the edit to see what reaches the file.</p>
      </div>
    );
  }
  if (project.slug === "ladybug" || project.slug === "personal-ai-digest") {
    return (
      <a className={styles.picture} data-project={project.slug} href={`/work/${project.slug}/`} aria-label={`See the ${project.title} case study`}>
        <div className={styles.evidence}><ProjectEvidence slug={project.slug} /></div>
      </a>
    );
  }
  return null;
}

/**
 * "In this issue": the three lead projects, each under a picture of the work
 * itself. The first runs the width of the page; the other two share a row.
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
          const lead = index === 0;
          return (
            <article key={project.slug} id={`project-${project.slug}`} className={lead ? `${styles.story} ${styles.lead}` : styles.story} aria-labelledby={`project-${project.slug}-title`}>
              <StoryPicture project={project} />
              <div className={styles.text}>
                <p className={styles.number}>No. {String(index + 1).padStart(2, "0")}</p>
                <h3 className={styles.title} id={`project-${project.slug}-title`}>
                  <a href={`/work/${project.slug}/`}>{project.title}</a>
                </h3>
                <p className={styles.summary}>{project.tagline}.</p>
                <ul className={styles.highlights}>
                  {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
                <a className={bands.cta} href={`/work/${project.slug}/`} aria-label={`${project.title} case study`}>Read the case study</a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
