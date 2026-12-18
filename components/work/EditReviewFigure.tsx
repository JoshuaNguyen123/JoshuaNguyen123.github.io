"use client";

import { useRef, useState } from "react";
import styles from "./EditReviewFigure.module.css";

const original = "We did not recieve the budget report in time, so the vote was postponed untill next month.";
const proposed = "The budget report arrived late, so the vote moves to next month.";

type Decision = "pending" | "accepted" | "rejected";

export function EditReviewFigure() {
  const [decision, setDecision] = useState<Decision>("pending");
  const primaryButton = useRef<HTMLButtonElement>(null);
  const pending = decision === "pending";
  const accepted = decision === "accepted";

  function choose(next: Decision) {
    setDecision(next);
    primaryButton.current?.focus();
  }

  return (
    <figure className={styles.figure} aria-label="Interactive Markdown edit review">
      <figcaption className={styles.bar}>
        <span className={styles.file}>Committee minutes.md</span>
        <span className={styles.example}>Interactive example</span>
      </figcaption>
      <div className={styles.status} role="status">
        {pending ? "1 proposed change" : accepted ? "Edit accepted · demo file updated" : "Edit rejected · original line kept"}
      </div>
      <div className={styles.sheet}>
        <div className={styles.noteTitle}><span aria-hidden="true"># </span>Committee minutes</div>
        <div className={styles.hunk}>
          {pending ? (
            <>
              <div><span className="visually-hidden">Original line. </span><del className={styles.removed}>{original}</del></div>
              <div><span className="visually-hidden">Proposed replacement. </span><ins className={styles.added}>{proposed}</ins></div>
            </>
          ) : (
            <div>{accepted ? proposed : original}</div>
          )}
          <div className={styles.actions}>
            <button ref={primaryButton} type="button" onClick={() => choose(pending ? "accepted" : "pending")}>
              <span aria-hidden="true">{pending ? "✓" : "↺"}</span>{pending ? "Accept edit" : "Reset example"}
            </button>
            {pending && <button type="button" onClick={() => choose("rejected")}><span aria-hidden="true">×</span>Reject</button>}
          </div>
        </div>
      </div>
    </figure>
  );
}
