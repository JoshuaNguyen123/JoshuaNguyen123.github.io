"use client";

import { useEffect, useReducer, useRef, type CSSProperties } from "react";
import { READING_LINE } from "@/lib/scroll";
import styles from "./IssueFolio.module.css";

export interface FolioSection {
  /** The id of the section's element on the page. */
  id: string;
  label: string;
}

interface FolioState {
  /** The section being read. */
  index: number;
  /** A section pointed at on the rail, shown in place of the one being read. */
  preview: number | null;
  /** Which way the shown section last changed, so its number and name arrive from that side. */
  direction: "down" | "up";
}

type FolioAction = { type: "read"; index: number } | { type: "preview"; index: number | null };

function reduce(state: FolioState, action: FolioAction): FolioState {
  const next = action.type === "read" ? { ...state, index: action.index } : { ...state, preview: action.index };
  const before = state.preview ?? state.index;
  const after = next.preview ?? next.index;
  if (after === before && next.index === state.index && next.preview === state.preview) return state;
  return { ...next, direction: after > before ? "down" : after < before ? "up" : state.direction };
}

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * The homepage's folio: a contents rail that travels down the page with the
 * reader. In the left margin it shows the number of the section being read, a
 * rail with one tick for each section and a marker that moves along it as the
 * page is read, and the section's name. Each tick is a link to its section,
 * and pointing at one shows that section's number and name before the jump.
 * Where there is no margin to hold it, only a hairline shows, along the top
 * edge. It only reads the scroll position: the links are ordinary anchors and
 * native scrolling is never intercepted.
 */
export function IssueFolio({ sections }: { sections: FolioSection[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, dispatch] = useReducer(reduce, { index: 0, preview: null, direction: "down" });

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * READING_LINE;
      const tops = sections.map((section) => document.getElementById(section.id)?.getBoundingClientRect().top ?? Infinity);
      let active = 0;
      tops.forEach((top, position) => {
        if (top <= line) active = position;
      });
      // How far through the section being read: to the next section's start, or to the end of the page.
      const read = line - tops[active];
      const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      const length = active + 1 < tops.length ? tops[active + 1] - tops[active] : read + Math.max(0, remaining);
      const within = length > 0 ? Math.min(1, Math.max(0, read / length)) : 0;
      ref.current?.style.setProperty("--folio-progress", ((active + within) / sections.length).toFixed(4));
      dispatch({ type: "read", index: active });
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

  const shown = state.preview ?? state.index;

  return (
    <div
      ref={ref}
      className={styles.folio}
      data-visible={state.index > 0 ? "" : undefined}
      data-direction={state.direction}
      style={{ "--folio-sections": sections.length } as CSSProperties}
    >
      <p className={styles.count} aria-hidden="true">
        <span key={shown} className={styles.numeral}>{pad(shown + 1)}</span>
        <span className={styles.total}>of {pad(sections.length)}</span>
      </p>
      <div className={styles.track}>
        <span className={styles.fill} />
        <span className={styles.marker} />
        <nav className={styles.ticks} aria-label="On this page" onMouseLeave={() => dispatch({ type: "preview", index: null })}>
          <ol>
            {sections.map((section, position) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={position === state.index ? "location" : undefined}
                  data-read={position < state.index ? "" : undefined}
                  onMouseEnter={() => dispatch({ type: "preview", index: position })}
                  onFocus={() => dispatch({ type: "preview", index: position })}
                  onBlur={() => dispatch({ type: "preview", index: null })}
                >
                  <span className="visually-hidden">{section.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
      <p className={styles.label} aria-hidden="true">
        <span key={shown} className={styles.name}>{sections[shown]?.label}</span>
      </p>
    </div>
  );
}
