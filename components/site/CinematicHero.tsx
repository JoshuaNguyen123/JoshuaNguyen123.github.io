import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./CinematicHero.module.css";

export function CinematicHero({ children }: { children: ReactNode }) {
  return (
    <section className={styles.hero} id="top" aria-labelledby="intro-title">
      <div className={styles.copy} data-hero-copy="">
        <h1 id="intro-title">Hi, I’m Josh.</h1>
        {children}
      </div>
      <div className={styles.landscape}>
        <Image
          src="/images/hiking-valley.jpg"
          alt="A trail through a rocky mountain valley opens onto the plains below"
          fill
          sizes="(max-width: 700px) 100vw, (min-width: 1350px) 660px, 50vw"
          preload
          className={styles.image}
        />
      </div>
    </section>
  );
}
