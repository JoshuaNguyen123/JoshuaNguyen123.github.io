"use client";

import { useEffect, useRef, useState } from "react";
import { READING_LINE } from "@/lib/scroll";
import styles from "./IssueFolio.module.css";

export interface FolioSection {
  /** The id of the section's element on the page. */
  id: string;
  label: string;
}

/**
 * The homepage's folio: a running head that travels down the page with the
 * reader. In the left margin it shows the number of the section being read, a
 * line that fills as the page is read, and the section's name; where there is
 * no margin to hold it, only the hairline shows, along the top edge. It is
 * decoration over the page's own headings, so it is hidden from assistive
 * technology, and it only reads the scroll position: native scrolling is never
 * intercepted.
 */
export function IssueFolio({ sections }: { sections: FolioSection[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * READING_LINE;
      let active = 0;
      sections.forEach((section, position) => {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= line) active = position;
      });
      setIndex(active);
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const progress = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      ref.current?.style.setProperty("--folio-progress", progress.toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sections]);

  return (
    <div ref={ref} className={styles.folio} aria-hidden="true" data-visible={index > 0 ? "" : undefined}>
      <p className={styles.count}>
        <span key={index} className={styles.numeral}>{String(index + 1).padStart(2, "0")}</span>
        <span className={styles.total}>of {String(sections.length).padStart(2, "0")}</span>
      </p>
      <span className={styles.track}><span className={styles.fill} /></span>
      <p className={styles.label}>
        <span key={index} className={styles.name}>{sections[index]?.label}</span>
      </p>
    </div>
  );
}
