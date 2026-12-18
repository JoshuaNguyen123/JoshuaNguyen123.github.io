import { ContactForm } from "@/components/contact/ContactForm";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { CinematicHero } from "@/components/site/CinematicHero";
import { IssueFolio, type FolioSection } from "@/components/site/IssueFolio";
import { PersonalIntro } from "@/components/site/PersonalIntro";
import { WorkIndex, type FeaturedProject } from "@/components/work/WorkIndex";
import { FEATURED_PROJECTS, projects } from "@/content/projects";
import { goatsPlate, spreadPlate } from "@/content/plates";
import { githubUrl, linkedInUrl, pullQuote, resumeUrl, siteName, siteUrl } from "@/content/site";
import { loadActivitySnapshot } from "@/lib/activity/load";
import { getPublishedPosts } from "@/lib/blog";
import { formatDate } from "@/lib/format";
import Image from "next/image";
import type { CSSProperties } from "react";
import bands from "@/components/site/bands.module.css";
import styles from "./home.module.css";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteName,
  url: siteUrl,
  image: `${siteUrl}/joshua-nguyen.jpg`,
  jobTitle: "Forward-deployed engineer and AI developer",
  address: { "@type": "PostalAddress", addressLocality: "Bozeman", addressRegion: "MT", addressCountry: "US" },
  sameAs: [githubUrl, linkedInUrl].filter(Boolean),
};

/** The sections the folio names as the page is read, in page order. */
const folioSections: FolioSection[] = [
  { id: "top", label: "Cover" },
  { id: "about", label: "A note from Josh" },
  { id: "work", label: "In this issue" },
  { id: "writing", label: "Writing" },
  { id: "activity", label: "The record" },
  { id: "contact", label: "Contact me" },
];

/** This year's Build Index as week columns, padded so each column starts on Sunday. */
function yearCalendar() {
  const snapshot = loadActivitySnapshot();
  const year = snapshot.range.end.slice(0, 4);
  const days = snapshot.buildIndex.days.filter((day) => day.date.startsWith(year));
  const leading = days.length ? new Date(`${days[0].date}T12:00:00Z`).getUTCDay() : 0;
  const cells = [...Array.from({ length: leading }, () => null), ...days];
  return {
    year,
    summary: snapshot.summaries[year],
    first: days[0]?.date,
    last: days.at(-1)?.date,
    weeks: Array.from({ length: Math.ceil(cells.length / 7) }, (_, week) => cells.slice(week * 7, week * 7 + 7)),
  };
}

export default function Home() {
  const posts = getPublishedPosts();
  const latestPost = posts[0];
  // The line over the writing spread only shows while the note it comes from is published.
  const quotedPost = posts.find((post) => post.slug === pullQuote.slug);
  const calendar = yearCalendar();
  const featured: FeaturedProject[] = projects.slice(0, FEATURED_PROJECTS).flatMap(({ slug, title, tagline, discipline, window, feature }) =>
    feature ? [{ slug, title, tagline, discipline, window, ...feature }] : [],
  );

  return (
    <>
      <SiteHeader variant="home" />
      <main id="main" className={styles.main}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />

        <CinematicHero><PersonalIntro /></CinematicHero>
        <IssueFolio sections={folioSections} />

        <section className={`${bands.band} ${bands.paper}`} id="about" aria-labelledby="about-title">
          <div className={styles.note}>
            <h2 className={styles.noteTitle} id="about-title">A note from Josh</h2>
            <div className={styles.portrait}>
              <Image
                src="/images/summit-portrait.jpg"
                alt="Joshua H Nguyen sitting on a rocky summit in a cap and a down jacket, looking out over a valley and distant ranges"
                width={1000}
                height={1250}
                sizes="(max-width: 860px) 240px, 25vw"
              />
            </div>
            <p className={styles.noteStatement}>
              I care about the parts of AI software that usually get skipped: the approval before a tool runs, the citation behind a sentence, the record you can replay when a step fails.
            </p>
            <div className={`${bands.prose} ${styles.noteBody}`}>
              <p>
                I work across the stack, from data pipelines and evaluation to the tools people use. I like problems that start out vague. I read what already exists and build a rough first version, then keep reshaping it until another person can understand it and trust it.
              </p>
              <p>I grew up in Bozeman, Montana, and it’s where I’m based for now. When I’m away from my desk, I’m usually at the gym, out hiking, or home with a book.</p>
              <p className={styles.signature}>Joshua H Nguyen</p>
            </div>
          </div>
        </section>

        <WorkIndex projects={featured} />

        <section className={`${bands.band} ${bands.flush} night`} id="more" aria-labelledby="more-title">
          <h2 className="visually-hidden" id="more-title">More projects</h2>
          <ul className={styles.also}>
            {projects.slice(FEATURED_PROJECTS).map((project, index) => (
              <li key={project.slug}>
                <a href={`/work/${project.slug}/`}>
                  <span className={styles.alsoNumber}>No. {String(index + FEATURED_PROJECTS + 1).padStart(2, "0")}</span>
                  <span className={styles.alsoTitle}>{project.title}</span>
                  <span className={styles.alsoNote}>{project.tagline}.</span>
                </a>
              </li>
            ))}
          </ul>
          <a className={bands.cta} href="/work/">All work</a>
        </section>

        <section className={`${styles.spread} night`} id="writing" aria-labelledby="writing-title">
          <Image className={styles.spreadImage} src={spreadPlate.src} alt={spreadPlate.alt} fill sizes="100vw" />
          <div className={styles.spreadInner}>
            <h2 className="visually-hidden" id="writing-title">Writing</h2>
            {quotedPost ? (
              <blockquote className={styles.quote}>
                <p>“{pullQuote.text}”</p>
              </blockquote>
            ) : null}
            {latestPost ? (
              <a className={styles.post} href={`/blog/${latestPost.slug}/`}>
                <span className={styles.postTitle}>{quotedPost?.slug === latestPost.slug ? "From" : "Latest note:"} <span>{latestPost.title}</span></span>
                <span className="writing-meta"><time dateTime={latestPost.publishedAt}>{formatDate(latestPost.publishedAt)}</time> · {latestPost.readingMinutes} min read</span>
              </a>
            ) : null}
            <a className={bands.cta} href="/blog/">All writing</a>
          </div>
        </section>

        <section className={`${bands.band} night`} id="activity" aria-labelledby="activity-title">
          <div className={`${bands.split} ${bands.splitFlip} ${styles.record}`}>
            <div>
              <h2 className={bands.title} id="activity-title">The record</h2>
              <p className={styles.recordNote}>
                {calendar.first && calendar.last ? <>One square for each day, {formatDate(calendar.first)} to {formatDate(calendar.last)}. </> : null}
                Daily totals only. No code, prompts, or project names.
              </p>
              <a className={bands.cta} href="/activity/">How each number is counted</a>
            </div>
            <div>
              <figure className={styles.calendar}>
                <div
                  className={styles.cells}
                  style={{ "--weeks": calendar.weeks.length } as CSSProperties}
                  role="img"
                  aria-label={`Daily Build Index for ${calendar.year}, one square per day; lighter squares mean more activity.`}
                >
                  {calendar.weeks.map((week, column) => (
                    <span key={column} className={styles.week} style={{ "--week": column } as CSSProperties}>
                      {week.map((day, row) => (
                        <span key={day?.date ?? `pad-${row}`} className={styles.cell} data-level={day ? day.level : undefined} />
                      ))}
                    </span>
                  ))}
                </div>
              </figure>
              {calendar.summary ? (
                <dl className={styles.stats}>
                  <div>
                    <dt>active build days in {calendar.year} so far</dt>
                    <dd>{calendar.summary.activeDays.toLocaleString("en-US")}</dd>
                  </div>
                  <div>
                    <dt>days in the longest streak</dt>
                    <dd>{calendar.summary.longestStreak.toLocaleString("en-US")}</dd>
                  </div>
                  <div>
                    <dt>GitHub contributions this year</dt>
                    <dd>{calendar.summary.contributions.toLocaleString("en-US")}</dd>
                  </div>
                </dl>
              ) : null}
            </div>
          </div>
        </section>

        {/* Between the record and the contact section: mountain goats from a hike, full width, with no words over them. */}
        <figure className={styles.view}>
          <Image className={styles.viewImage} src={goatsPlate.src} alt={goatsPlate.alt} fill sizes="100vw" />
        </figure>

        <section className={`${bands.band} night`} id="contact" aria-labelledby="contact-title">
          <div className={`${bands.split} ${bands.splitFlip} ${styles.contact}`}>
            <div>
              <h2 className={bands.title} id="contact-title">Contact me</h2>
              <p className={bands.statement}>If you have a question about a project or want to talk about something I wrote, send me a note.</p>
              <div className={styles.channels}>
                {linkedInUrl ? <a href={linkedInUrl} target="_blank" rel="noreferrer">Message me on LinkedIn</a> : null}
                <a href={githubUrl} target="_blank" rel="noreferrer">GitHub, JoshuaNguyen123</a>
                {resumeUrl ? <a href={resumeUrl} target="_blank" rel="noreferrer">Download my resume</a> : null}
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
