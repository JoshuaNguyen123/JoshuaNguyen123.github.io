import { SiteFooter } from "@/components/site/SiteFooter";
import { EditReviewFigure } from "@/components/work/EditReviewFigure";
import caseStyles from "./research.module.css";
import { ArchitectureDiagram } from "@/components/work/ArchitectureDiagram";
import { ProjectEvidence } from "@/components/work/ProjectEvidence";
import { ScrollSections } from "@/components/site/ScrollSections";
import { SiteHeader } from "@/components/site/SiteHeader";
import styles from "@/components/site/frame.module.css";
import { getProject, getProjects } from "@/content/projects";
import { ogImage, siteName } from "@/content/site";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.problem,
    alternates: { canonical: `/work/${project.slug}/` },
    openGraph: {
      title: project.title,
      description: project.problem,
      type: "article",
      url: `/work/${project.slug}/`,
      authors: [siteName],
      images: [ogImage],
    },
  };
}

export default async function WorkCaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const research = project.slug === "research-agent-platform";
  const all = getProjects();
  const next = all[(all.indexOf(project) + 1) % all.length];
  const story = [
    ["How the pieces connect", project.howItConnects],
    ["What was hard", project.whatWasHard],
    ["What it taught me", project.reflection],
  ] as const;

  const facts = (
    <dl className={styles.facts}>
      <dt>Discipline</dt>
      <dd>{project.discipline}</dd>
      <dt>Repository</dt>
      <dd>
        {project.href ? (
          <a className={styles.link} href={project.href} target="_blank" rel="noreferrer">View repository</a>
        ) : (
          <>Private repository · <a href="/#contact">ask me about it</a></>
        )}
      </dd>
    </dl>
  );
  const previewHeading = research ? "Tracing a note to its source" : "Inside the app";
  const preview = project.preview ? (
    <section className={`${styles.section} ${styles.wide}`} data-section={previewHeading}>
      <h2 className={styles.label} data-section-label>{previewHeading}</h2>
      {research && (
        <p className={styles.prose}>
          In this capture, “Quantum error correction” is selected in the graph. The inspector
          on the right shows its source passages and related concepts, so you can follow a
          connection back to the notes that support it.
        </p>
      )}
      <figure className={styles.figure}>
        <a href={project.preview.src} target="_blank" rel="noreferrer" aria-label="Open the full-size product capture (new tab)">
          <Image src={project.preview.src} alt={project.preview.alt} width={project.preview.width} height={project.preview.height} sizes="(max-width: 760px) 90vw, 75vw" />
        </a>
        <figcaption>{project.preview.caption}. Open the image to explore it at full size.</figcaption>
      </figure>
    </section>
  ) : null;
  const screenGroups = (after: boolean) =>
    (project.screens ?? []).filter((group) => Boolean(group.after) === after).map((group) => {
      const single = group.shots.length === 1;
      const figure = (
        <figure className={styles.figure}>
          <div className={single ? undefined : styles.shots}>
            {group.shots.map((shot) => (
              <a key={shot.src} href={shot.src} target="_blank" rel="noreferrer" aria-label="Open this capture at full size (new tab)">
                <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={single ? "(max-width: 760px) 90vw, 75vw" : "(max-width: 760px) 45vw, 340px"} />
              </a>
            ))}
          </div>
          <figcaption>{group.caption}. Open {single ? "the image" : "either image"} to see it at full size.</figcaption>
        </figure>
      );
      return single ? (
        <section key={group.heading} className={`${styles.section} ${styles.wide}`} data-section={group.heading}>
          <h2 className={styles.label} data-section-label>{group.heading}</h2>
          <p className={styles.prose}>{group.prose}</p>
          {figure}
        </section>
      ) : (
        <section key={group.heading} className={styles.section} data-section={group.heading}>
          <h2 className={styles.label} data-section-label>{group.heading}</h2>
          <div className={styles.content}>
            <p className={styles.prose}>{group.prose}</p>
            {figure}
          </div>
        </section>
      );
    });
  // Two projects have a product capture of their own to show.
  const evidence = project.slug === "ladybug" || project.slug === "personal-ai-digest" ? project.slug : null;
  const evidenceHeading = evidence === "ladybug" ? "Inside the app" : "A sample lesson";
  const architectureHeading = research ? "Who can write to the vault?" : "Architecture";

  return (
    <>
      <SiteHeader current="work" />
      <main className={`${styles.main} night`} id="main">
        <article>
          {research ? (
            <header className={caseStyles.opening}>
              <a className={styles.back} href="/work/">All work</a>
              <div className={caseStyles.layout}>
                <div className={caseStyles.heading}>
                  <h1>{project.title}</h1>
                  <p className={styles.lede}>
                    In review mode, you see each edit the research agent wants to make.
                    You decide which changes reach your Markdown files.
                  </p>
                </div>
                <div className={caseStyles.review} id="edit-review">
                  <EditReviewFigure />
                </div>
                <div className={caseStyles.details}>{facts}</div>
              </div>
            </header>
          ) : (
            <header className={styles.intro}>
              <a className={styles.back} href="/work/">All work</a>
              <h1>{project.title}</h1>
              <p className={styles.lede}>{project.problem}</p>
              {facts}
            </header>
          )}

          <ScrollSections>
            {project.window && (
              <section className={`${styles.section} ${styles.wide}`} data-section="A review in the app">
                <h2 className={styles.label} data-section-label>A review in the app</h2>
                <p className={styles.prose}>
                  Here the agent was asked to tighten a demo note and fix its typos, and it proposed two edits.
                  Each one shows the original sentence struck through with the rewrite below it.
                  You can accept or reject each edit on its own, or all of them from the bar above the note.
                </p>
                <figure className={styles.figure}>
                  <a href={project.window.src} target="_blank" rel="noreferrer" aria-label="Open the full-size capture of review mode (new tab)">
                    <Image src={project.window.src} alt={project.window.alt} width={project.window.width} height={project.window.height} sizes="(max-width: 760px) 90vw, 75vw" />
                  </a>
                  <figcaption>{project.window.caption}. Open the image to see it at full size.</figcaption>
                </figure>
              </section>
            )}
            {!research && preview}
            {screenGroups(false)}
            {!research && (
              <section className={styles.section} data-section="What it does">
                <h2 className={styles.label} data-section-label>What it does</h2>
                <p className={styles.prose}>{project.whatItDoes}</p>
              </section>
            )}
            {evidence && (
              <section className={styles.section} data-section={evidenceHeading}>
                <h2 className={styles.label} data-section-label>{evidenceHeading}</h2>
                <div className={styles.evidence}><ProjectEvidence slug={evidence} /></div>
              </section>
            )}
            {screenGroups(true)}

            <section className={`${styles.section} ${styles.wide}`} data-section={architectureHeading}>
              <h2 className={styles.label} data-section-label>{architectureHeading}</h2>
              {research && (
                <p className={styles.prose}>
                  Only the agent host can read and write vault files. When you accept an edit,
                  the editor sends a typed request through Electron’s main process to the host.
                  The host writes the change to ordinary Markdown, so you can open the same
                  folder in Obsidian.
                </p>
              )}
              <figure className={styles.figure}>
                <ArchitectureDiagram slug={project.slug} label={`Architecture diagram of ${project.title}`} />
                <figcaption>How the pieces connect, at a glance. <a href={project.image} target="_blank" rel="noreferrer">Open the full-size diagram (new tab)</a></figcaption>
              </figure>
            </section>

            {research ? (
              <section className={styles.section} data-section="Updating the agent core">
                <h2 className={styles.label} data-section-label>What if the agent core changes?</h2>
                <div className={styles.content}>
                  <p className={styles.prose}>
                    The core has its own upstream project. I pinned it to a commit and gave
                    the desktop app three typed interfaces for working with it. That lets
                    me take upstream changes without maintaining a second agent.
                  </p>
                  <p className={styles.prose}>
                    If an update breaks one of those interfaces, the build fails at compile time.
                    I find out while integrating the update, before it can reach someone’s vault.
                  </p>
                </div>
              </section>
            ) : story.map(([heading, text]) => (
              <section className={styles.section} key={heading} data-section={heading}>
                <h2 className={styles.label} data-section-label>{heading}</h2>
                <p className={styles.prose}>{text}</p>
              </section>
            ))}
            {research && preview}
          </ScrollSections>

          <footer className={styles.section}>
            <h2 className={styles.label}>Next project</h2>
            <div className={styles.content}>
              <ul className={styles.rows}>
                <li>
                  <a href={`/work/${next.slug}/`}>
                    <span className={styles.rowTitle}>{next.title}</span>
                    <span className={styles.rowNote}>{next.tagline}</span>
                  </a>
                </li>
              </ul>
              <a className={styles.textLink} href="/work/">All work</a>
            </div>
          </footer>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
