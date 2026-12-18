import { linkedInProfileUrl } from "./linkedin-posts";

export const siteName = "Joshua H Nguyen";
export const siteUrl = "https://joshuanguyen123.github.io";
export const siteRole = "Forward-deployed engineer";
export const siteTitle = `${siteName}, ${siteRole}`;
export const siteDescription =
  "Joshua H Nguyen is a forward-deployed engineer who builds AI tools, currently based in Bozeman, Montana. This site has his projects, their case studies, and notes on building AI agents.";
export const githubUrl = "https://github.com/JoshuaNguyen123";
export const linkedInUrl = linkedInProfileUrl;

// Set this to "/Joshua-Nguyen-Resume.pdf" once the file is in public/ (and
// allow-listed in scripts/validate-public-repo.mjs). Until then no Resume link
// renders anywhere, so nothing dead ships.
export const resumeUrl: string | null = null;

/** The line set over the homepage's writing spread, and the note it comes from. */
export const pullQuote = {
  text: "Reality usually finds the embarrassing parts faster than I do.",
  slug: "why-this-site-exists",
} as const;

/** The intro's "Now" line: what is being built at the moment. */
export const currentFocus = {
  label: "Building Research Agent Platform, a desktop research workspace",
  href: "/work/research-agent-platform/",
} as const;

// The link-preview card. It is rendered from the homepage cover by `npm run og:render`;
// run that again after changing the cover's photograph, headline, or typeface.
export const ogImage = {
  url: "/og-personal.jpg",
  width: 1200,
  height: 630,
  alt: "A black and white photograph of cloud between mountain peaks, under the name Joshua H Nguyen and the words: Hi, I’m Josh. I’m a forward-deployed engineer.",
} as const;

// The primary navigation, in the order the homepage runs. Every page shows all
// five. Work, Writing, and Activity are pages of their own; About and Contact
// are the homepage's closing sections.
export const navLinks = [
  { key: "work", label: "Work", href: "/work/" },
  { key: "writing", label: "Writing", href: "/blog/" },
  { key: "activity", label: "Activity", href: "/activity/" },
  { key: "about", label: "About", href: "/#about" },
  { key: "contact", label: "Contact", href: "/#contact" },
] as const;

export type NavKey = (typeof navLinks)[number]["key"];
