import { navLinks, resumeUrl, siteName, siteRole, type NavKey } from "@/content/site";
import { issueSeason } from "@/lib/format";
import styles from "./SiteHeader.module.css";

/**
 * Every page carries the name and the same five links. On the homepage the
 * header is the cover's masthead: the name runs the width of the page over the
 * photograph, with the place above it and the issue line beneath.
 */
export function SiteHeader({ current, variant }: { current?: NavKey; variant?: "home" }) {
  const home = variant === "home";
  return (
    <header className={`site-header${home ? ` ${styles.home}` : ""}`}>
      {home ? <p className={styles.place}>Bozeman, Montana</p> : null}
      <a className="wordmark" href="/" aria-label={`${siteName} home`}>
        {siteName}
      </a>
      <nav aria-label="Primary navigation">
        {navLinks.map((link) => (
          <a key={link.key} href={link.href} aria-current={link.key === current ? "page" : undefined}>
            {link.label}
          </a>
        ))}
        {resumeUrl ? <a className="site-header-resume" href={resumeUrl} target="_blank" rel="noreferrer">Resume</a> : null}
      </nav>
      {home ? (
        <p className={styles.issue}>
          <span>{siteRole}</span>
          <span>{issueSeason()}</span>
        </p>
      ) : null}
    </header>
  );
}
