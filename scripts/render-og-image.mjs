// Renders public/og-personal.jpg, the 1200x630 card that link previews show.
// Reuses the exported homepage's split hero, mountain photograph, and type.
// Usage: npm run build, then npm run og:render. The image is committed.
// Needs Playwright with Chromium, which is not a project dependency:
//   npm install --no-save playwright && npx playwright install chromium
import { access } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { createStaticPreview } from "./preview.mjs";

const WIDTH = 1200;
const HEIGHT = 630;
const OUTPUT = "public/og-personal.jpg";

const outRoot = path.resolve("out");
await access(path.join(outRoot, "index.html")).catch(() => {
  throw new Error("No static export found. Run npm run build first.");
});

let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)("playwright"));
} catch {
  throw new Error("Playwright is not installed. Run: npm install --no-save playwright && npx playwright install chromium");
}

const server = createStaticPreview(outRoot);
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const browser = await chromium.launch();
try {
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Preview server failed to bind");
  const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  await page.goto(`http://127.0.0.1:${address.port}/`, { waitUntil: "networkidle" });

  // Keep the exact homepage photograph, typefaces and headline. A social
  // thumbnail has room for the opening sentence of the introduction.
  await page.evaluate(async () => {
    const intro = document.querySelector("[data-hero-copy] p");
    const photo = document.querySelector("#top img");
    if (!intro?.textContent?.trim() || !photo) throw new Error("The homepage hero is missing its introduction or photograph");
    const sentences = new Intl.Segmenter("en", { granularity: "sentence" }).segment(intro.textContent.trim());
    intro.textContent = sentences[Symbol.iterator]().next().value.segment.trim();
    await photo.decode();
  });
  await page.addStyleTag({ content: `
    html, body { overflow: hidden; }
    .site-header { height: 96px; padding: 0 56px; }
    .site-header .wordmark { font-size: 28px; }
    .site-header nav, .site-footer, [data-hero-copy] a, #top ~ * { display: none; }
    #top {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.07fr);
      height: 480px; margin: 0 56px;
    }
    #top [data-hero-copy] { padding: 0 30px 0 0; }
    #top h1 { font-size: 88px; margin-bottom: 28px; }
    #top p { font-size: 36px; line-height: 1.2; max-width: 19ch; }
  ` });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: OUTPUT, type: "jpeg", quality: 88 });
  console.log(`wrote ${path.normalize(OUTPUT)} (${WIDTH}x${HEIGHT})`);
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
