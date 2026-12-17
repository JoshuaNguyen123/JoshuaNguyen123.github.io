import Image from "next/image";
import type { ReactNode } from "react";
import { coverPlate, photoCredit } from "@/content/plates";
import { projects } from "@/content/projects";
import { loadActivitySnapshot } from "@/lib/activity/load";
import styles from "./CinematicHero.module.css";

/**
 * The cover. The masthead above it is the site header (SiteHeader, home
 * variant); this is the photograph, the greeting, and the cover lines that
 * point at what is inside. The picture is static: nothing here listens to scroll.
 */
export function CinematicHero({ children }: { children: ReactNode }) {
  const snapshot = loadActivitySnapshot();
  const year = snapshot.range.end.slice(0, 4);
  const activeDays = snapshot.summaries[year]?.activeDays;
  const stories = projects.slice(0, 2);

  return (
    <section className={styles.cover} id="top" aria-labelledby="intro-title">
      <Image src={coverPlate.src} alt={coverPlate.alt} fill sizes="100vw" preload className={styles.image} />
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.copy} data-hero-copy="">
          <h1 id="intro-title">Hi, I’m Josh.</h1>
          {children}
        </div>
        <ul className={styles.lines} aria-label="Inside">
          {stories.map((project) => (
            <li key={project.slug}>
              <a href={`/work/${project.slug}/`}>
                <span className={styles.lineTitle}>{project.title}</span>
                <span className={styles.lineNote}>{project.tagline}.</span>
              </a>
            </li>
          ))}
          <li>
            <a href="#activity">
              <span className={styles.lineTitle}>The record</span>
              <span className={styles.lineNote}>
                {activeDays ? `${activeDays.toLocaleString("en-US")} days of building in ${year}, and what the count leaves out.` : "A year of building, counted by the day."}
              </span>
            </a>
          </li>
        </ul>
        <p className={styles.credit}>Cover: {photoCredit}</p>
      </div>
    </section>
  );
}
