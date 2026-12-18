import Image from "next/image";
import type { ReactNode } from "react";
import { coverPlate } from "@/content/plates";
import styles from "./CinematicHero.module.css";

/**
 * The opening screen: one photograph, left almost bare. The site header lies
 * over its top edge and the greeting sits at the lower left. The photo credit is
 * in the footer. On very wide screens the page is drawn larger (see --page-zoom
 * in globals.css); the cover's box is left out of that so it still fills the
 * window exactly, and only its copy is scaled. Nothing here listens to scroll:
 * the drift as the cover leaves the window is a scroll timeline in the stylesheet.
 */
export function CinematicHero({ children }: { children: ReactNode }) {
  return (
    <section className={styles.cover} id="top" aria-labelledby="intro-title" data-full-bleed="">
      <Image src={coverPlate.src} alt={coverPlate.alt} fill sizes="100vw" preload className={styles.image} />
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.inner} data-scaled="">
        <div className={styles.copy} data-hero-copy="">
          <h1 id="intro-title">Hi, I’m Josh.</h1>
          {children}
        </div>
      </div>
    </section>
  );
}
