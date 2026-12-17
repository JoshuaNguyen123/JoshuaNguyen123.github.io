import Image from "next/image";
import type { ReactNode } from "react";
import type { Plate } from "@/content/plates";
import frame from "./frame.module.css";
import styles from "./PageOpening.module.css";

/**
 * The top of a subpage: its title and a line or two, on a night band. An index
 * page opens on one of the photographs, the way the homepage does, and the
 * site header then lies over the top of the picture (the `page-plate` class is
 * what the header looks for). Case studies and notes open plainly, because the
 * picture there is the work itself.
 */
export function PageOpening({ plate, focus, children }: { plate?: Plate; focus?: string; children: ReactNode }) {
  if (!plate) return <header className={`${frame.intro} night`}>{children}</header>;
  return (
    <header className={`${frame.intro} ${styles.plate} night page-plate`}>
      <Image className={styles.image} src={plate.src} alt={plate.alt} fill sizes="100vw" preload style={focus ? { objectPosition: focus } : undefined} />
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.copy}>{children}</div>
    </header>
  );
}
