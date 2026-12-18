import { readFile } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { parseBlogFrontmatter } from "../lib/blog.ts";

const forbiddenBasenames = new Set(["agents.md", "claude.md"]);
const forbiddenPathSegments = new Set([".claude"]);
const allowedDocumentationPaths = new Set(["readme.md"]);
const allowedPublicPaths = new Set([
  "public/apple-touch-icon.png",
  "public/data/activity.json",
  "public/favicon.ico",
  "public/favicon.svg",
  "public/joshua-nguyen.jpg",
  "public/images/mountain-panorama.webp",
  "public/images/hiking-valley.jpg",
  "public/images/hiking-goats.jpg",
  "public/images/trout-leap.webp",
  "public/images/topography.svg",
  "public/images/glacier-clouds.jpg",
  "public/images/glacier-lake-evening.jpg",
  "public/images/glacier-peaks-cloud.jpg",
  "public/images/glacier-lake-reflection.jpg",
  "public/images/glacier-leaves.jpg",
  "public/images/glacier-mountain-face.jpg",
  "public/images/glacier-peak-lake.jpg",
  "public/images/glacier-lake-sky.jpg",
  "public/images/glacier-ferns.jpg",
  "public/images/summit-portrait.jpg",
  "public/images/goats-moon.jpg",
  "public/images/attribution.txt",
  "public/projects/research-agent-graph.webp",
  "public/projects/research-review-window.webp",
  "public/projects/ladybug-simulator.webp",
  "public/projects/deep-today-wide.webp",
  "public/projects/deep-focus-display.webp",
  "public/projects/deep-dial.webp",
  "public/projects/deep-desk-clock.webp",
  "public/projects/deep-ring.webp",
  "public/projects/deep-day-card.webp",
  "public/projects/deep-year-card.webp",
  "public/og-personal.jpg",
  "public/robots.txt",
]);
const allowedEnvironmentExamples = new Set([".env.example", ".env.live.example"]);
const forbiddenCredentialExtensions = new Set([".key", ".p12", ".pfx", ".jks", ".keystore"]);
const credentialDetectors = [
  ["GitHub token", /(?:github_pat_[A-Za-z0-9_]{40,}|gh[pousr]_[A-Za-z0-9]{36,})/],
  ["Anthropic API key", /sk-ant-[A-Za-z0-9_-]{20,}/],
  ["OpenAI API key", /sk-(?!ant-)(?:proj-)?[A-Za-z0-9_-]{20,}/],
  ["AWS access key", /AKIA[0-9A-Z]{16}/],
  ["Google API key", /AIza[0-9A-Za-z_-]{35}/],
  ["Slack token", /xox[baprs]-[0-9A-Za-z-]{10,}/],
  ["Stripe live secret", /sk_live_[0-9A-Za-z]{16,}/],
  ["Supabase secret", /sb_secret_[0-9A-Za-z_-]{16,}/],
  ["npm access token", /npm_[A-Za-z0-9]{36}/],
  ["private key", /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
];

function normalizeRepositoryPath(file) {
  return file.replaceAll("\\", "/").replace(/^\.\//, "");
}

function isBinary(contents) {
  return contents.subarray(0, 8_192).includes(0);
}

function isAllowedArchitectureDiagram(normalizedPath) {
  return /^public\/projects\/[a-z0-9-]+-architecture\.svg$/.test(normalizedPath);
}

export function validatePublicFiles(files) {
  const violations = [];
  for (const file of files) {
    const repositoryPath = normalizeRepositoryPath(file.path);
    const normalizedPath = repositoryPath.toLowerCase();
    const basename = path.posix.basename(normalizedPath);
    const extension = path.posix.extname(basename);
    const pathSegments = normalizedPath.split("/");
    const isPublishedBlogPost = /^content\/blog\/[^_/][^/]*\.mdx?$/.test(normalizedPath);

    if (forbiddenBasenames.has(basename)) violations.push({ path: repositoryPath, reason: "local agent instruction file is tracked" });
    else if ([".md", ".mdx"].includes(extension) && !allowedDocumentationPaths.has(normalizedPath) && !isPublishedBlogPost) violations.push({ path: repositoryPath, reason: "non-published documentation is tracked" });
    if (pathSegments.some((segment) => forbiddenPathSegments.has(segment))) violations.push({ path: repositoryPath, reason: "local agent configuration is tracked" });
    if (normalizedPath === "activity.json") violations.push({ path: repositoryPath, reason: "duplicate root activity snapshot is tracked" });
    if (normalizedPath.startsWith("public/") && !allowedPublicPaths.has(normalizedPath) && !isAllowedArchitectureDiagram(repositoryPath)) violations.push({ path: repositoryPath, reason: "unapproved public asset is tracked" });
    if (basename.startsWith(".env") && !allowedEnvironmentExamples.has(basename)) violations.push({ path: repositoryPath, reason: "non-example environment file is tracked" });
    if (extension === ".pem" || forbiddenCredentialExtensions.has(extension)) violations.push({ path: repositoryPath, reason: "credential or private-key container is tracked" });
    if (!file.contents || isBinary(file.contents)) continue;

    const contents = file.contents.toString("utf8");
    if (isPublishedBlogPost) {
      try {
        if (parseBlogFrontmatter(contents).data.draft === true) violations.push({ path: repositoryPath, reason: "private draft is tracked in the public repository" });
      } catch {
        violations.push({ path: repositoryPath, reason: "blog frontmatter cannot be parsed safely" });
      }
    }
    for (const [label, pattern] of credentialDetectors) {
      if (pattern.test(contents)) violations.push({ path: repositoryPath, reason: `${label} pattern detected` });
    }
  }
  return violations;
}

export async function validateTrackedRepository(root = process.cwd(), { includeUntracked = false } = {}) {
  const listed = spawnSync("git", ["ls-files", "-z", ...(includeUntracked ? ["--cached", "--others", "--exclude-standard"] : [])], { cwd: root, encoding: "utf8", windowsHide: true });
  if (listed.status !== 0) throw new Error("Public repository safety check could not enumerate tracked files");
  const paths = [...new Set(listed.stdout.split("\0").filter(Boolean))].sort();
  const files = await Promise.all(paths.map(async (file) => ({ path: file, contents: await readFile(path.join(root, file)) })));
  return { paths, violations: validatePublicFiles(files) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const { paths, violations } = await validateTrackedRepository(process.cwd(), { includeUntracked: process.argv.includes("--include-untracked") });
    if (violations.length) {
      process.stderr.write(`Public repository safety check failed:\n${violations.map(({ path: file, reason }) => `- ${file}: ${reason}`).join("\n")}\n`);
      process.exitCode = 1;
    } else {
      process.stdout.write(`Public repository safety check passed for ${paths.length} source files.\n`);
    }
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  }
}
