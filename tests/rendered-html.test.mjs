import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("public identity, editorial writing, and public social surfaces are source-safe", async () => {
  const [page, blog, article, work, layout, linkedIn, linkedInWidget, activitySummary, styles, site, projects, header, footer, notFound] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/blog/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/blog/[slug]/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/work/[slug]/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../content/linkedin-posts.ts", import.meta.url), "utf8"),
    readFile(new URL("../components/social/LinkedInWidget.tsx", import.meta.url), "utf8"),
    readFile(new URL("../components/activity/ActivitySummary.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../content/site.ts", import.meta.url), "utf8"),
    readFile(new URL("../content/projects.ts", import.meta.url), "utf8"),
    readFile(new URL("../components/site/SiteHeader.tsx", import.meta.url), "utf8"),
    readFile(new URL("../components/site/SiteFooter.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/not-found.tsx", import.meta.url), "utf8"),
  ]);
  const summaryCards = await readFile(new URL("../lib/activity/summary-cards.ts", import.meta.url), "utf8");
  const definitions = await readFile(new URL("../components/activity/ActivityDefinitions.tsx", import.meta.url), "utf8");
  // The name renders in the shared header; the page carries it as structured data.
  assert.match(site, /siteName = "Joshua H Nguyen"/);
  assert.match(page, /name: siteName/);
  const personalIntro = await readFile(new URL("../components/site/PersonalIntro.tsx", import.meta.url), "utf8");
  // The introduction is first-person prose: the job, the wider interests, and a link to the current project.
  assert.match(personalIntro, /I’m a forward-deployed engineer\./);
  assert.match(personalIntro, /generalist at heart/);
  assert.match(personalIntro, /href="\/work\/research-agent-platform\/#edit-review"/);
  const workIndex = await readFile(new URL("../components/work/WorkIndex.tsx", import.meta.url), "utf8");
  assert.match(page, /I work across the stack/);
  // The note's portrait is my own summit photograph. The file is already black and white, so the
  // stylesheet adds no filter of its own.
  const homeStyles = await readFile(new URL("../app/home.module.css", import.meta.url), "utf8");
  assert.match(page, /src="\/images\/summit-portrait\.jpg"/);
  assert.match(page, /width=\{1000\}\s+height=\{1250\}/);
  assert.doesNotMatch(homeStyles.match(/\.portrait img \{[^}]*\}/)[0], /grayscale/);
  // The other photograph of mine, the mountain goats, runs full width between the record and the
  // contact section with no words over it, and the footer says which pictures are mine.
  const ownPlates = await readFile(new URL("../content/plates.ts", import.meta.url), "utf8");
  assert.match(ownPlates, /goatsPlate[^}]*goats-moon\.jpg/);
  assert.match(page, /id="activity"[\s\S]*<figure className=\{styles\.view\}>\s*<Image className=\{styles\.viewImage\} src=\{goatsPlate\.src\} alt=\{goatsPlate\.alt\}[\s\S]*id="contact"/);
  assert.match(homeStyles, /\.view \{[^}]*aspect-ratio: 2 \/ 1;[^}]*width: 100%; z-index: 4;/);
  assert.match(footer, /Photographs: \{photoCredit\} Public domain\. \{ownPhotoCredit\}/);
  // The last section is named the way the folio names it, and like the other section titles it
  // carries no full stop.
  assert.match(page, /id="contact-title">Contact me<\/h2>/);
  assert.match(page, /\{ id: "contact", label: "Contact me" \}/);
  // The record and the contact section sit one after the other, so their titles keep the same gap.
  assert.match(homeStyles, /\.record h2 \{ margin-bottom: var\(--space-4\); \}/);
  assert.match(homeStyles, /\.contact h2 \{ margin-bottom: var\(--space-4\); \}/);
  // The folio is a contents rail: one ordinary anchor for each section, named for screen readers,
  // hidden outright while it is unseen, and it never takes over scrolling.
  const folio = await readFile(new URL("../components/site/IssueFolio.tsx", import.meta.url), "utf8");
  const folioStyles = await readFile(new URL("../components/site/IssueFolio.module.css", import.meta.url), "utf8");
  assert.match(folio, /<nav className=\{styles\.ticks\} aria-label="On this page"/);
  assert.match(folio, /href=\{`#\$\{section\.id\}`\}/);
  assert.match(folio, /<span className="visually-hidden">\{section\.label\}<\/span>/);
  assert.doesNotMatch(folio, /preventDefault|scrollTo\(|scrollIntoView|wheel/);
  assert.match(folioStyles, /\.folio \{[^}]*visibility: hidden;/);
  assert.match(folioStyles, /\.ticks a:focus-visible \{ outline: 1px solid currentColor;/);
  // The record's year fills in week by week with the scroll, in the stylesheet only, and stays
  // whole where scroll timelines or motion are not available.
  assert.match(page, /className=\{styles\.week\} style=\{\{ "--week": column \}/);
  assert.match(homeStyles, /\.calendar \{[^}]*view-timeline: --record block;/);
  assert.match(homeStyles, /@supports \(animation-timeline: view\(\)\) \{\s*@media \(prefers-reduced-motion: no-preference\)[\s\S]*\.week \{\s*animation: record-fill linear both; animation-timeline: --record;/);
  assert.match(projects, /a small distributed system/);
  assert.match(projects, /Tuesday's lesson to depend on what Monday showed/);
  // Copy is written plainly: no em dashes anywhere in the home page source.
  assert.doesNotMatch(page, /\u2014/);
  assert.doesNotMatch(projects, /\u2014/);
  // The Obsidian plugin and the repository template are no longer listed, linked, or referred to.
  assert.doesNotMatch(`${projects}${personalIntro}${page}`, /Obsidian Research Agent|obsidian-research|Obsidian plugin/i);
  assert.doesNotMatch(`${projects}${personalIntro}${page}`, /Autonomous Repository|autonomous-repository|repository template/i);
  assert.match(projects, /Engineering Activity Portfolio/);
  assert.match(projects, /Research Agent Platform/);
  const projectOrder = [
    "Research Agent Platform",
    "Deep",
    "Personal AI Digest",
    "Ladybug",
    "Teach Anything",
    "Engineering Activity Portfolio",
    "Great Outdoors Intelligence",
    "Local-First Meeting Transcription",
  ].map((project) => projects.indexOf(project));
  assert.ok(projectOrder.every((position) => position >= 0));
  assert.deepEqual(projectOrder, [...projectOrder].sort((a, b) => a - b));
  // Selected work (the WorkIndex section) leads; contact closes the page.
  assert.match(workIndex, /id="work"/);
  const sectionOrder = [page.indexOf("<WorkIndex"), ...["more", "writing", "activity", "contact"].map((id) => page.indexOf(`id="${id}"`))];
  assert.ok(sectionOrder.every((position) => position >= 0));
  assert.deepEqual(sectionOrder, [...sectionOrder].sort((a, b) => a - b));
  // The homepage uses native case-study links and a static landscape.
  const hero = await readFile(new URL("../components/site/CinematicHero.tsx", import.meta.url), "utf8");
  const plates = await readFile(new URL("../content/plates.ts", import.meta.url), "utf8");
  assert.match(hero, /src=\{coverPlate\.src\}/);
  assert.match(plates, /coverPlate[^}]*glacier-clouds\.jpg/);
  assert.doesNotMatch(hero, /requestAnimationFrame|scrollTo\(/);
  assert.match(workIndex, /href=\{`\/work\/\$\{project\.slug\}\/`\}/);
  assert.doesNotMatch(workIndex, /preventDefault|scrollTo\(|wheel/);
  // Subpage sections follow the same reading line, under the same rules.
  const scrollSections = await readFile(new URL("../components/site/ScrollSections.tsx", import.meta.url), "utf8");
  assert.match(scrollSections, /READING_LINE \} from "@\/lib\/scroll"/);
  assert.match(scrollSections, /\{ passive: true \}/);
  assert.match(scrollSections, /requestAnimationFrame/);
  assert.doesNotMatch(scrollSections, /preventDefault|scrollTo\(|wheel/);
  for (const source of [work, article]) assert.match(source, /<ScrollSections>/);
  assert.doesNotMatch(page, /className="interests-section"/);
  // About is prose: no bold-led list of interests, and nothing folded behind a disclosure.
  assert.doesNotMatch(page, /interests\.map|<details/);
  // One shared header and footer on every public page. The primary links wrap
  // on a phone instead of hiding behind a menu, so no stylesheet may hide them.
  assert.doesNotMatch(header, /MobileNav/);
  assert.doesNotMatch(styles, /\.site-header > nav \{[^}]*display: none/);
  assert.match(header, /aria-current=\{link\.key === current \? "page" : undefined\}/);
  // Every page shows the same five links, in the order the homepage runs. The
  // homepage's header over the landscape once dropped two of them.
  assert.match(header, /\{navLinks\.map\(/);
  assert.doesNotMatch(header, /\.filter\(/);
  assert.match(footer, /\{navLinks\.map\(/);
  assert.deepEqual([...site.matchAll(/\{ key: "(\w+)", label: "\w+", href: "([^"]+)" \}/g)].map(([, key, href]) => [key, href]), [
    ["work", "/work/"], ["writing", "/blog/"], ["activity", "/activity/"], ["about", "/#about"], ["contact", "/#contact"],
  ]);
  // Work is a page of its own, on the same frame as the homepage and every subpage.
  const workIndexPage = await readFile(new URL("../app/work/page.tsx", import.meta.url), "utf8");
  assert.match(workIndexPage, /<SiteHeader current="work" \/>/);
  assert.match(workIndexPage, /<SiteFooter/);
  assert.match(workIndexPage, /id="main"/);
  for (const source of [workIndexPage, blog, article, work, notFound]) assert.match(source, /site\/frame\.module\.css"/);
  // Subpages speak the same language: a night header and opening band with
  // the title in the homepage's italic, a night body (a note is read on paper,
  // like the note on the homepage), section titles on the homepage's
  // five-to-seven split, and full-width sections where the content needs the
  // room. The private editor keeps its own shell.
  const frameStyles = await readFile(new URL("../components/site/frame.module.css", import.meta.url), "utf8");
  const opening = await readFile(new URL("../components/site/PageOpening.tsx", import.meta.url), "utf8");
  assert.match(header, /className=\{`site-header night/);
  assert.match(opening, /\$\{frame\.intro\} night/);
  assert.match(opening, /page-plate/);
  assert.match(styles, /\.site-header:has\(\+ main > \.page-plate\) \{[^}]*position: absolute/);
  assert.match(frameStyles, /\.intro h1 \{[^}]*font-style: italic/);
  for (const source of [workIndexPage, blog, work, notFound]) assert.match(source, /className=\{`\$\{styles\.main\} night`\}/);
  assert.match(article, /<PageOpening>/);
  assert.match(frameStyles, /\.section \{[^}]*grid-template-columns: minmax\(0, 5fr\) minmax\(0, 7fr\)/);
  assert.match(frameStyles, /\.label \{[^}]*font-size: var\(--text-feature\)/);
  assert.match(work, /\$\{styles\.section\} \$\{styles\.wide\}/);
  const adminPage = await readFile(new URL("../app/admin/page.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(adminPage, /SiteHeader|SiteFooter|frame\.module|bands\.module/);
  // Inline diagrams set their labels in the site's own typeface, which every
  // device loads, so a label never outgrows the box it was measured for.
  const diagramStyles = await readFile(new URL("../components/work/ArchitectureDiagram.module.css", import.meta.url), "utf8");
  assert.match(diagramStyles, /\.diagram :global\(svg \*\) \{ font-family: var\(--font-sans\) !important; \}/);
  assert.match(diagramStyles, /\.diagram :global\(foreignObject\) \{ overflow: visible; \}/);
  // The homepage runs in bands on that same container. The introduction sits
  // beside the opening landscape, and the dark bands only remap colour roles.
  const bands = await readFile(new URL("../components/site/bands.module.css", import.meta.url), "utf8");
  assert.match(bands, /\.band \{ padding: var\(--band-space\) var\(--gutter-centered\); \}/);
  for (const source of [page, workIndex]) assert.match(source, /site\/bands\.module\.css"/);
  assert.match(page, /<CinematicHero><PersonalIntro \/><\/CinematicHero>/);
  assert.match(hero, /<h1[^>]*>Hi, I’m Josh\.<\/h1>\s*\{children\}/);
  // The cover fills the window on every screen. On very wide screens the page is
  // drawn larger, but the cover's own box is left out so its height stays exact.
  const heroStyles = await readFile(new URL("../components/site/CinematicHero.module.css", import.meta.url), "utf8");
  assert.match(heroStyles, /\.cover \{[^}]*min-height: max\(520px, 100svh\);/);
  assert.match(hero, /data-full-bleed=""/);
  assert.match(hero, /className=\{styles\.inner\} data-scaled=""/);
  assert.match(styles, /@media \(min-width: 2200px\) and \(min-height: 900px\) \{ :root \{ --page-zoom: 1\.1; \} \}/);
  assert.match(styles, /main:has\(> \[data-full-bleed\]\) > :not\(\[data-full-bleed\]\),\n\[data-full-bleed\] > \[data-scaled\] \{ zoom: var\(--page-zoom\); \}/);
  assert.match(styles, /\.night, \.site-footer \{[^}]*--ink: var\(--night-ink\)/);
  for (const id of ["activity", "contact"]) assert.match(page, new RegExp(`className=\\{\`\\$\\{bands\\.band\\} night\`\\} id="${id}"`));
  for (const source of [page, blog, article, work, notFound]) {
    assert.match(source, /<SiteHeader/);
    assert.match(source, /<SiteFooter/);
    assert.match(source, /id="main"/);
  }
  assert.match(layout, /className="skip-link" href="#main"/);
  assert.match(footer, /GitHub/);
  // No Resume link ships until the PDF exists; the slot is the config value.
  assert.match(site, /export const resumeUrl: string \| null = null;/);
  assert.match(header, /resumeUrl \? <a/);
  assert.match(work, /What it taught me/);
  // Every project renders: featured entries plus compact cards, one tile each,
  // with a real link (never a styled <strong>) and an image slot for later.
  const tile = await readFile(new URL("../components/work/ProjectTile.tsx", import.meta.url), "utf8");
  assert.match(page, /projects\.slice\(0, FEATURED_PROJECTS\)/);
  assert.match(page, /projects\.slice\(FEATURED_PROJECTS\)/);
  assert.doesNotMatch(page, /<strong><span>View project/);
  assert.doesNotMatch(workIndex, /"use client"|useState/);
  assert.match(workIndex, /project\.highlights\.map/);
  assert.match(page, /href=\{`\/work\/\$\{project\.slug\}\/`\}/);
  assert.match(projects, /image: string;/);
  assert.match(work, /Architecture diagram of/);
  assert.match(tile, /project-tile--image/);
  assert.match(tile, /Architecture diagram of/);
  assert.match(tile, /aria-hidden="true"/);
  assert.doesNotMatch(`${page}${workIndex}${blog}${article}${work}${linkedInWidget}${header}${footer}${notFound}`, /[↗↘←→]|[\u{1F300}-\u{1FAFF}]/u);
  assert.doesNotMatch(workIndex, /—/);
  assert.doesNotMatch(blog, /Coming soon|placeholder|lorem ipsum/i);
  assert.doesNotMatch(`${page}${layout}`, /Josh B\./);
  assert.match(layout, /Archivo/);
  assert.doesNotMatch(layout, /Geist|Playfair|Inter\b/);
  assert.doesNotMatch(layout, /Newsreader/);
  assert.match(site, /https:\/\/joshuanguyen123\.github\.io/);
  assert.match(layout, /metadataBase: new URL\(siteUrl\)/);
  assert.match(layout, /colorScheme: "light"/);
  assert.match(layout, /apple: "\/apple-touch-icon\.png"/);
  assert.match(linkedIn, /linkedInPosts: ExternalPost\[\] = defineExternalPosts\(\[\]\)/);
  assert.match(linkedIn, /linkedin\.com\/in\/joshua-nguyen-6a812a210/);
  // Card labels and notes live in the shared summary-cards module so the
  // dashboard and /activity can never drift apart; both surfaces must use it.
  assert.match(summaryCards, /Cursor observed days/);
  assert.match(summaryCards, /session records \+ privacy-reduced usage-date evidence/);
  assert.match(activitySummary, /from "@\/lib\/activity\/summary-cards"/);
  assert.match(definitions, /from "@\/lib\/activity\/summary-cards"/);
  assert.match(definitions, /summaryCardExplanations/);
  // Font stacks must be declared on body: next/font puts --font-archivo
  // on the body class, and a token declared on :root cannot
  // see them, which once dropped the whole site to Times New Roman.
  assert.match(styles, /body \{[^}]*--font-sans: var\(--font-archivo\)/);
  assert.doesNotMatch(styles.slice(0, styles.indexOf("body {")), /--font-(serif|sans):/);
  // Every size and colour comes from the token block; raw literals are the drift this guards against.
  const normalizedStyles = styles.replace(/\r\n/g, "\n");
  const afterTokens = normalizedStyles.slice(normalizedStyles.indexOf("\n}\n") + 3);
  assert.doesNotMatch(afterTokens, /font-size: \d+px/);
  assert.doesNotMatch(afterTokens, /#[0-9a-f]{6}\b/i);
  assert.doesNotMatch(afterTokens, /font-family: var\(--font-archivo\)/);
  const mobileStyles = styles.slice(styles.indexOf("@media (max-width: 760px)"), styles.indexOf("@media (prefers-reduced-motion: reduce)"));
  // Notes are full-width rows with inline meta; the old two-column row once
  // squeezed the summary into a 51px column on phones.
  assert.match(styles, /\.writing-list > a \{[^}]*display: block/);
  assert.match(page, /className="writing-meta"/);
  assert.doesNotMatch(mobileStyles, /\.writing-list/);
});

test("static architecture keeps a validated public live-feed fallback without a server API", async () => {
  const [config, packageJson, dashboard, parser, feed, definitions, activityPage] = await Promise.all([
    readFile(new URL("../next.config.ts", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../components/activity/ActivityDashboard.tsx", import.meta.url), "utf8"),
    readFile(new URL("../lib/activity/live-snapshot.ts", import.meta.url), "utf8"),
    readFile(new URL("../components/activity/ActivityFeedProvider.tsx", import.meta.url), "utf8"),
    readFile(new URL("../components/activity/ActivityDefinitions.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/activity/page.tsx", import.meta.url), "utf8"),
  ]);
  assert.match(config, /output: "export"/);
  assert.doesNotMatch(packageJson, /vinext|cloudflare|drizzle|wakatime/i);
  assert.match(feed, /parseActivitySnapshot/);
  assert.match(feed, /shouldUseActivitySnapshot/);
  assert.match(feed, /cache: "no-store"/);
  assert.match(feed, /snapshot\.mode !== "observed"/);
  // Both activity surfaces must share one validated snapshot and freshness
  // status. A second polling owner can quietly show different live records.
  assert.equal((activityPage.match(/<ActivityFeedProvider /g) ?? []).length, 1);
  assert.match(activityPage, /<ActivityFeedProvider initialData=\{data\}>[\s\S]*<ActivityDashboard \/>[\s\S]*<ActivityDefinitions \/>[\s\S]*<\/ActivityFeedProvider>/);
  for (const consumer of [dashboard, definitions]) {
    assert.match(consumer, /const \{ data, feedState \} = useActivityFeed\(\)/);
    assert.doesNotMatch(consumer, /fetch\(|setInterval\(|parseActivitySnapshot|shouldUseActivitySnapshot/);
  }
  assert.match(dashboard, /Verified bundled snapshot/);
  assert.match(dashboard, /Observed activity/);
  assert.match(dashboard, /Usage evidence/);
  assert.match(dashboard, /Every square is one calendar day, in Mountain Time when I’m home and in local time when I travel/);
  assert.match(dashboard, /observed activity, not productivity/);
  assert.match(dashboard, /activityTimestampFormatter/);
  // Still an explicit zone rather than the viewer's locale -- it is now taken
  // from the snapshot instead of hard-coded, so timestamps read in the zone the
  // data was actually bucketed in.
  assert.match(dashboard, /activityTimestampFormatter = \(timeZone: string\) =>/);
  assert.match(dashboard, /new Intl\.DateTimeFormat\("en-US", \{\s+timeZone,/);
  assert.doesNotMatch(dashboard, /new Date\([^)]*\)\.toLocaleString\(\)/);
  assert.match(parser, /hasExactKeys/);
  assert.match(parser, /aggregate-v6/);
});
