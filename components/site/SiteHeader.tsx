import { navLinks, resumeUrl, siteName, type NavKey } from "@/content/site";
import styles from "./SiteHeader.module.css";

/**
 * Every page carries the name and the same five links. On the homepage the
 * header lies over the top of the opening photograph.
 */
export function SiteHeader({ current, variant }: { current?: NavKey; variant?: "home" }) {
  const home = variant === "home";
  return (
    <header className={`site-header${home ? ` ${styles.home}` : ""}`}>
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
    </header>
  );
}
