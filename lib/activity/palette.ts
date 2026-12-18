import type { ActivityChannel } from "./types";

export const providerPalettes: Record<ActivityChannel, readonly [string, string, string, string, string, string]> = {
  // Every ramp starts from the same quiet square on the dark page and steps
  // toward white, so the busiest day is the brightest. The Build Index is
  // neutral gray, matching --level-* in app/globals.css. Each tool's ramp is
  // toned very slightly, the way a print is toned; identity comes from the
  // labelled marks next to each heading, never from the tone alone.
  "build-index": ["#242322", "#3b3a38", "#575552", "#7c7a76", "#aba8a2", "#f3f2ee"],
  github: ["#242322", "#353e39", "#4b5d52", "#6a8474", "#9ab3a3", "#e6f1e9"],
  codex: ["#242322", "#353b43", "#4a5767", "#6a7c90", "#9aaabc", "#e6ecf4"],
  cursor: ["#242322", "#3f363e", "#5d4e5b", "#867083", "#b49eb1", "#f2e8f0"],
  "claude-code": ["#242322", "#433a34", "#64544b", "#8d7768", "#bca597", "#f5ebe3"],
};
