import bands from "@/components/site/bands.module.css";
import Image from "next/image";
import { ProjectEvidence } from "@/components/work/ProjectEvidence";
import { ArchitectureDiagram } from "@/components/work/ArchitectureDiagram";
import type { Project } from "@/content/projects";
import styles from "./WorkIndex.module.css";

export type FeaturedProject = Pick<Project, "slug" | "title" | "tagline" | "discipline"> &
  NonNullable<Project["feature"]>;

function WorkFigure({ project }: { project: FeaturedProject }) {
  if (project.slug === "research-agent-platform") {
    return (
      <figure className={styles.reviewCapture}>
        <Image
          src="/projects/research-edit-review.webp"
          alt="A proposed correction to the demo note Committee minutes, with the original text struck through and Accept and Reject controls below it"
          width={668}
          height={240}
          sizes="(max-width: 760px) 90vw, 50vw"
        />
        <figcaption>Inline edit review in the desktop app. The file still holds the original text.</figcaption>
      </figure>
    );
  }
  if (project.slug === "ladybug" || project.slug === "personal-ai-digest") return <ProjectEvidence slug={project.slug} />;
  return <ArchitectureDiagram slug={project.slug} label={`Architecture diagram of ${project.title}`} />;
}

export function WorkIndex({ projects }: { projects: FeaturedProject[] }) {
  return (
    <section className={`${bands.band} ${styles.section}`} id="work" aria-labelledby="work-title">
      <h2 className={styles.heading} id="work-title">Selected work</h2>
      {projects.map((project) => (
        <article key={project.slug} id={`project-${project.slug}`} className={styles.row} aria-labelledby={`project-${project.slug}-title`}>
          <div className={styles.intro}>
            <h3 className={styles.title} id={`project-${project.slug}-title`}>
              <a href={`/work/${project.slug}/`}>{project.title}</a>
            </h3>
            <p className={styles.summary}>{project.tagline}.</p>
          </div>
          <a className={styles.figure} data-project={project.slug} href={`/work/${project.slug}/`} aria-label={`See the ${project.title} case study`}>
            <WorkFigure project={project} />
          </a>
          <div className={styles.details}>
            <ul className={styles.highlights}>
              {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
            <p className={bands.meta}>{project.discipline}</p>
            <a className={bands.cta} href={`/work/${project.slug}/`} aria-label={`${project.title} case study`}>Read the case study</a>
          </div>
        </article>
      ))}
    </section>
  );
}
