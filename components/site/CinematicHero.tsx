import Image from "next/image";
import type { ReactNode } from "react";
import { coverPlate, photoCredit } from "@/content/plates";
import styles from "./CinematicHero.module.css";

/**
 * The opening screen: one photograph, left almost bare. The site header lies
 * over its top edge; the greeting sits at the lower left and the photo credit
 * at the lower right. The picture is static: nothing here listens to scroll.
 */
export function CinematicHero({ children }: { children: ReactNode }) {
  return (
    <section className={styles.cover} id="top" aria-labelledby="intro-title">
      <Image src={coverPlate.src} alt={coverPlate.alt} fill sizes="100vw" preload className={styles.image} />
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.copy} data-hero-copy="">
          <h1 id="intro-title">Hi, I’m Josh.</h1>
          {children}
        </div>
        <p className={styles.credit}>Cover: {photoCredit}</p>
      </div>
    </section>
  );
}
