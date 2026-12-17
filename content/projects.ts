export interface Project {
  slug: string;
  number: string;
  title: string;
  description: string;
  reflection: string;
  discipline: string;
  /** One line for the homepage index. */
  tagline: string;
  /** Featured projects only: the homepage summary and three checkable facts. */
  feature?: { summary: string; highlights: [string, string, string] };
  /** A real product capture, kept separate from the architecture diagram. */
  preview?: { src: string; alt: string; width: number; height: number; caption: string };
  /** A capture of the whole app window, shown on the homepage and in the case study. */
  window?: { src: string; alt: string; width: number; height: number; caption: string };
  /** The capture that pictures the project on the homepage, when it has no window or review capture. */
  cover?: Screen;
  /** Captures for the case study, each group under its own heading. One shot runs the full width; two sit side by side. */
  screens?: ScreenGroup[];
  href: string | null;
  /** Architecture diagram under public/, e.g. "/projects/ladybug-architecture.svg". */
  image: string;
  problem: string;
  whatItDoes: string;
  howItConnects: string;
  whatWasHard: string;
}

export interface Screen { src: string; alt: string; width: number; height: number }
export interface ScreenGroup {
  heading: string;
  prose: string;
  caption: string;
  shots: Screen[];
  /** Placed after "What it does" rather than before it. */
  after?: boolean;
}

export const FEATURED_PROJECTS = 3;

function diagram(slug: string): string {
  return `/projects/${slug}-architecture.svg`;
}

// Lead with the desktop review workflow, followed by the focus timer and the digest.
// Every claim here should match the project's code and its diagram in
// content/architecture/<slug>.mmd.
export const projects: Project[] = [
  {
    slug: "research-agent-platform",
    number: "01",
    title: "Research Agent Platform",
    description:
      "A desktop research workspace built on Electron and CodeMirror 6, working directly on ordinary Obsidian-compatible vaults. The agent core is vendored at a pinned commit behind three typed seams rather than forked, and only a separate agent-host process ever reads or writes the vault. In review mode, the agent's edits arrive as inline hunks to accept or reject before they are written. It runs as a packaged Windows app with local engines for dictation, OCR, completion, and code sandboxes, and hundreds of Playwright journeys cover the loop.",
    reflection:
      "The three typed seams ended up being the whole contract between the app and the agent core. When a vendor bump breaks one, the build fails at compile time and the change never reaches someone's vault.",
    discipline: "TypeScript · Electron · Desktop app",
    tagline: "Review an agent’s proposed edit before it reaches your notes",
    feature: {
      summary: "A desktop workspace for research, linked notes, and editing with an agent's help.",
      highlights: [
        "Only one part of the app can write to your notes",
        "Follow any link in the graph back to the passage it came from",
        "Your notes stay in ordinary Markdown files",
      ],
    },
    preview: {
      src: "/projects/research-agent-graph.webp",
      alt: "Research Agent Platform in a demo vault: the knowledge graph's Map lens, linking research notes and concepts, with the selected concept's salience, source passages, and related nodes in the inspector",
      width: 1600, height: 1000, caption: "Knowledge graph · Demo vault · November 2026",
    },
    window: {
      src: "/projects/research-review-window.webp",
      alt: "Research Agent Platform in review mode, dark theme: the note Committee minutes shows two proposed edits. In each, the original sentence is struck through in red and a shorter rewrite sits below it in green, with accept and reject buttons beside it. The assistant panel on the right holds the request to tighten the note and fix the typos.",
      width: 2880, height: 1800, caption: "Review mode · Demo vault · December 2026",
    },
    href: null,
    image: diagram("research-agent-platform"),
    problem:
      "A desktop research workspace where an agent's edits wait for your review before any file changes.",
    whatItDoes:
      "A desktop workspace that opens ordinary vault folders. Its knowledge graph links notes, concepts, sources, and agent runs, with Map, Atlas, and Code lenses and an inspector that shows why each node matters and which passages it came from. The agent runs inside the app, and a permission mode decides how its edits land: read only, review, where each change appears as an inline hunk to accept or reject, or auto-apply.",
    howItConnects:
      "A sandboxed renderer draws the editor, review, and graph, and reaches everything else through typed IPC. The main process owns the windows and sealed API keys and forwards requests to an agent-host process, the only part of the app that reads or writes the vault. The host runs missions through the vendored core across three typed seams and sends prompts only to the model provider you choose. The vault stays plain Markdown, so Obsidian can open the same folder.",
    whatWasHard:
      "The agent core is developed outside the app, and forking it would have meant maintaining two agents. So the core is vendored at a pinned commit, and the app reaches it only through three typed seams.",
  },
  {
    slug: "deep",
    number: "02",
    title: "Deep",
    description:
      "A local focus timer and planner for Windows and the browser. You write down the few things that matter today, pick one, and start the clock. The journal is SQLite, run in the page through sql.js and saved to IndexedDB, and the desktop app also writes it to a file with a copy for each of the last seven days. Under Tauri 2, a small Rust layer does what a web page can't: the tray, the taskbar progress bar, global shortcuts, and minimizing the apps you've blocked while a focus block runs. There is no account, no sync, and no server, and more than 1,700 tests cover it.",
    reflection:
      "The timer itself was the easy part. Most of the care went into what happens around it: a crash on the completion screen, a laptop that sleeps through the end of a block, a backup that won't open.",
    discipline: "TypeScript · Rust · Tauri",
    tagline: "A focus timer for a short daily list, kept entirely on your own machine",
    feature: {
      summary:
        "A focus timer and planner for Windows and the browser. You write down the few things that matter today, pick one, and start the clock. There's no account, no sync, and no server.",
      highlights: [
        "No account, no sync, and no server",
        "Your record is one SQLite file, with a copy kept for each of the last seven days",
        "On Windows, it minimizes the apps you've blocked while a focus block runs",
      ],
    },
    cover: {
      src: "/projects/deep-desk-clock.webp",
      alt: "Deep's desk clock on a wide screen, between blocks: an analog clock face reading 10:39, with Monday, December 7 under it, 1 hour 10 minutes of a 4 hour goal today, a study group at 4:00 PM, and the next task, the History essay, at 1 hour 30 minutes.",
      width: 2880, height: 1620,
    },
    screens: [
      {
        heading: "Inside the app",
        prose:
          "This is the Today view on a full screen. The list has five tasks, each with a time target. Two are done and the History essay is selected, so its ninety minutes show beside the Begin focus button. Under the list, today's focus time counts toward a four-hour goal.",
        caption: "The Today view · Sample data · December 2026",
        shots: [
          {
            src: "/projects/deep-today-wide.webp",
            alt: "Deep's Today view on a wide screen, for Monday, December 7: five tasks with time targets, two struck through as done, the History essay selected, and a Begin focus button set to 1 hour 30 minutes, ending at 12:09 PM. Under it, today's total reads 1 hour 10 minutes of a 4 hour goal.",
            width: 2880, height: 1620,
          },
        ],
      },
      {
        heading: "A block running",
        prose:
          "Press Begin and everything else gets out of the way. In full screen, a running block turns into a display you can read from across the room. Here the time is shown as a dial. The colored wedge is the time left, and it shrinks as the block runs. Below it are the countdown, the task, and the time the block ends. Today's total and the clock stay in the corners.",
        caption: "A running block in the Dial view · Sample data · December 2026",
        shots: [
          {
            src: "/projects/deep-dial.webp",
            alt: "Deep's big display during a focus block, on a wide screen, with the Dial timer view: a clock face whose green wedge covers the time left, about three quarters of the block, above 1:10:37 in digits, the task History, Essay: body paragraphs, ends 12:09 PM, and Pause and Finish buttons.",
            width: 2880, height: 1620,
          },
        ],
      },
      {
        heading: "Three ways to show the time",
        prose:
          "You can choose how the time is shown. Besides the dial, there's a thin ring around the countdown that shrinks as the block runs, or just the digits over a progress line. The mini timer shows a small ring or dial to match.",
        caption: "The same block in the Ring and Digits views · Sample data",
        shots: [
          {
            src: "/projects/deep-ring.webp",
            alt: "The same block with the Ring timer view: a thin green ring around the digits 1:10:37, about three quarters full.",
            width: 2880, height: 1620,
          },
          {
            src: "/projects/deep-focus-display.webp",
            alt: "The same block with the Digits timer view: 1:10:37 in very large digits across the screen, over a progress line.",
            width: 2880, height: 1620,
          },
        ],
      },
      {
        heading: "Between blocks",
        after: true,
        prose:
          "If you leave Deep in full screen for two minutes between blocks, it turns into a desk clock. It shows the time, the date, today's focus against your goal, and your next event and task. Press any key or move the mouse and the app comes back. This is the analog face. There's a digital one too.",
        caption: "The desk clock, analog face · Sample data · December 2026",
        shots: [
          {
            src: "/projects/deep-desk-clock.webp",
            alt: "Deep's desk clock on a wide screen, between blocks: an analog clock face reading 10:39, with Monday, December 7 under it, 1 hour 10 minutes of a 4 hour goal today, a study group at 4:00 PM, and the next task, the History essay, at 1 hour 30 minutes.",
            width: 2880, height: 1620,
          },
        ],
      },
      {
        heading: "What it keeps",
        after: true,
        prose:
          "You can save a day, a week, or a year as an image. The card shows totals, blocks, and subjects, but never a task name or a note, so you can share it without revealing what you were working on.",
        caption: "A day's card and a year's card, as the app saves them · Sample data",
        shots: [
          {
            src: "/projects/deep-day-card.webp",
            alt: "A day's card from Deep for Friday, December 4: 1 hour 35 minutes of focus in 3 blocks, each block placed along the day's clock, the time by subject, and a bar for each day of the week.",
            width: 1200, height: 1500,
          },
          {
            src: "/projects/deep-year-card.webp",
            alt: "Deep's year card for 2026: 22 hours of focus on 12 days, a square for every day of the year, six facts such as the longest streak and the busiest hour, and the time by subject.",
            width: 1200, height: 1500,
          },
        ],
      },
    ],
    href: null,
    image: diagram("deep"),
    problem:
      "A focus timer that stays out of the way: one short list, one clock, and a record that never leaves your machine.",
    whatItDoes:
      "Deep is a focus timer built around a short daily list. You write down three to five things, pick one, and start. The block runs for as long as that task's target. Pauses, time away from the keyboard, and switching tasks partway through are all tracked, so the record stays honest, and an Insights view shows when you focus and how well. Planning has its own tab, with a calendar, goals for the day, week, month, and year, and calendar files you can import.",
    howItConnects:
      "The same React app runs in the browser as an installable PWA and inside a Tauri 2 window on Windows. A Zustand store in the main window holds the tasks and the running block. SQLite runs in the page through sql.js. Every save goes to IndexedDB, and on the desktop a Rust command also writes it to a file and keeps the daily copies. Insights reads its own copy of the journal in a web worker, so years of history never slow the window down. The quick-add box is a second window that only sends requests. The main window does all the writing, and each request carries an ID so a retry can't add the same task twice.",
    whatWasHard:
      "Never losing a block. A finished session is saved to disk before you press Save, so if the app crashes on the completion screen, you come back to it with your note intact. If a block ends while the computer is asleep, it's recorded as ending when it was supposed to. If the journal can't be opened, Deep sets a copy aside and never overwrites it. And app blocking turns itself off five minutes after a block was due to end, even if Deep has stopped responding.",
  },
  {
    slug: "personal-ai-digest",
    number: "03",
    title: "Personal AI Digest",
    description:
      "A retrieval pipeline that emailed me grounded technical lessons twice a day from March to September 2026. A Cloudflare Worker fired each send on time, because GitHub's own scheduler drifts by hours, and a GitHub Actions job retrieved evidence from the knowledge store, SQLite or Postgres with pgvector, for a model to draft from. A quality gate dropped any lesson whose factual paragraphs did not cite that evidence. Ingestion runs as a separate job, so a stalled ingest never stopped the mail.",
    reflection:
      "The citation rule is why I trusted the lessons enough to study from them. Keeping ingest and delivery apart mattered just as much, because either one could fail without stopping the other.",
    discipline: "Python · RAG · Cloudflare Workers",
    tagline: "Cited technical lessons in my inbox, twice a day from March to September",
    feature: {
      summary:
        "A pipeline that emailed me short technical lessons twice a day from March to September 2026. Every factual paragraph had to cite the source it came from.",
      highlights: [
        "Collecting sources and sending lessons are separate jobs",
        "Either one can fail without taking the other down",
        "A Cloudflare Worker kept the schedule, because GitHub's scheduler ran hours late",
      ],
    },
    href: null,
    image: diagram("personal-ai-digest"),
    problem:
      "A daily technical lesson I'll actually study from, built on sources I already trust and delivered on time without a babysitter.",
    whatItDoes:
      "Twice a day, the pipeline picked three topics from algorithms, systems, and machine learning. For each one it pulled evidence from my own knowledge store and emailed me a short lesson, with a review section for spaced repetition. A model drafted each lesson from that evidence, and every factual paragraph had to cite it. It ran from March to September 2026.",
    howItConnects:
      "The ingest job splits sources into chunks, tags and embeds them, and saves them to the knowledge store, which is SQLite or Postgres with pgvector. That's all it does. On schedule, a Cloudflare Worker starts a GitHub Actions job that retrieves and condenses the evidence, asks Ollama Cloud for a draft, runs the citation check, and emails whatever passes over SMTP. A send log committed to git stops a retried run from mailing the same lesson twice. If ingest stalls, the mail still goes out from what's already indexed.",
    whatWasHard:
      "A model will happily invent a fluent lesson if you let it. So a quality check drops any lesson whose factual paragraphs don't cite quoted evidence, and it rejects any number the evidence doesn't contain.",
  },
  {
    slug: "ladybug",
    number: "04",
    title: "Ladybug",
    description:
      "A private photo and writing space for two people. One React app runs two ways: a deterministic simulator that shows both phones side by side with no credentials, and a connected PWA backed by Supabase, with row-level security, private storage, and realtime state. It began as a native SwiftUI and Firebase app, and the simulator and that app's backend share one package of product rules. Verification covers the migrations, a three-account connected journey, WebKit and Chromium end-to-end runs, and the iOS handoff, all on self-hosted CI.",
    reflection:
      "The simulator was worth building first. It shows both phones side by side with no accounts, so I found the basic product mistakes before I was paying for cloud time.",
    discipline: "TypeScript · Swift · Supabase",
    tagline: "A private photo and writing space for two people",
    feature: {
      summary:
        "A private photo and writing space for exactly two people. The same React app runs two ways: as a simulator that needs no accounts, or as a connected app on Supabase. That let me prove the product before paying for the cloud. It began as a SwiftUI app.",
      highlights: [
        "A simulator runs both phones side by side with no credentials",
        "Row-level security, checked by a three-account test",
        "Migrations, journeys, and the iOS handoff run on self-hosted CI",
      ],
    },
    href: null,
    image: diagram("ladybug"),
    problem:
      "A photo and writing space for two people that has to stay private and reliable on two phones at once.",
    whatItDoes:
      "Ladybug is a shared space for exactly two people, with photos, short pieces of writing, and daily prompts. The same React app runs in two modes: a simulator with fixed, repeatable data, and a connected app on Supabase. That let me prove the product before I started paying for the cloud. It began life as a SwiftUI and Firebase app.",
    howItConnects:
      "The simulator shows both phones side by side with no accounts needed, and it's where I catch product mistakes. The connected app queues writes while offline and sends them through Supabase RPCs, the only way to write, into Postgres behind row-level security. Photos are redrawn in the browser before they reach private storage, and Realtime only signals that something changed. A self-hosted CI run checks the migrations, a three-account test, WebKit and Chromium, and the iOS handoff.",
    whatWasHard:
      "A two-person app still has two accounts, two devices, uploads, notifications, and realtime state. I had to treat it as a small distributed system from the start, and check the migrations, a three-account test, and both browser engines in CI.",
  },
  {
    slug: "teach-anything",
    number: "05",
    title: "Teach Anything",
    description:
      "An adaptive learning engine that plans each session from what the learner actually remembers. It combines FSRS-6 forgetting curves, Bayesian mastery estimates, and sandboxed code exercises on top of a pure, seeded core, so the same learning state always produces the same plan, and every mastery update is kept in an append-only event log. Every question has to cite its source.",
    reflection:
      "Getting a model to write a lesson takes an afternoon. Getting Tuesday's lesson to depend on what Monday showed took the rest of the project.",
    discipline: "TypeScript · Learning systems",
    tagline: "A lesson planner that remembers what Monday taught",
    href: null,
    image: diagram("teach-anything"),
    problem:
      "A lesson planner that remembers what Monday actually taught, instead of improvising a new syllabus every time someone opens the app.",
    whatItDoes:
      "Teach Anything plans each session from what the learner actually remembers. It combines FSRS-6 forgetting curves, six Bayesian mastery estimates per concept, and code exercises that run in a sandbox. The engine is a pure function with a fixed seed, no clock, and no I/O, so the same state always produces the same plan and I can check it. Every question has to cite its source, and the database won't serve one that doesn't.",
    howItConnects:
      "Pages reach stored state only through a session service, which hands the learning history to the engine and saves what comes back. FSRS decides when an item is due. A priority selector decides what goes into the session, using predicted recall, readiness, prerequisites, and deadlines. Every model call goes through one gateway to the provider the learner sets up, and a background worker builds new courses that a person has to approve.",
    whatWasHard:
      "The schedule had to adapt to the learner, and I had to be able to prove that it did. That meant putting the memory math in a pure, deterministic core and testing it in a simulation.",
  },
  {
    slug: "engineering-activity-portfolio",
    number: "06",
    title: "Engineering Activity Portfolio",
    description:
      "This site. A collector on my machine reads activity from the tools I work in, publishes daily counts to a live feed, and the site draws them as heatmaps. Nothing about the code or the projects leaves the machine.",
    reflection:
      "I ended up putting the privacy rules and the source of each number on the page itself, where a visitor can check them.",
    discipline: "TypeScript · Data visualization",
    tagline: "A public record of the days I build, with the private details left out",
    href: "https://github.com/JoshuaNguyen123/JoshuaNguyen123.github.io",
    image: diagram("engineering-activity-portfolio"),
    problem:
      "A public record of when I was building that never publishes prompts, paths, or project names.",
    whatItDoes:
      "This site. Small collectors on my machine read activity from the tools I work in, boil it down to daily counts, and publish that as a feed. The homepage draws those counts as one square per day. The Activity page shows the full heatmaps and explains what each number counts and what it leaves out.",
    howItConnects:
      "The collectors stay on my machine and output only dates and counts. A publish step writes the public snapshot. The static site reads that snapshot, draws the heatmaps, and can check the published feed for a newer day. Prompts, code, filenames, repository names, and raw IDs never make it into the snapshot.",
    whatWasHard:
      "The hard part was deciding what to leave out. A feed of what I was working on would have been more interesting to look at, but it would also have published prompts, paths, and project names. So the site shows a calendar of the days I worked and explains publicly how each count is made.",
  },
  {
    slug: "great-outdoors-intelligence",
    number: "07",
    title: "Great Outdoors Intelligence",
    description:
      "Ranks Montana river reaches for fly fishing by live conditions instead of showing a wall of gauges. It pulls river gauges, FWP closures, NWS forecasts, SNOTEL snowpack, fire perimeters, and avalanche zones into one local bundle, scores reaches with deterministic rules that show their reasons, and archives FWP closures daily, because FWP keeps no history. More activities and offline trip bundles were designed but never built.",
    reflection:
      "The product is the ranking. The dashboard exists so you can argue with it.",
    discipline: "Python · Data pipelines",
    tagline: "Montana rivers ranked for fly fishing by live conditions",
    href: null,
    image: diagram("great-outdoors-intelligence"),
    problem:
      "Where to go outside in Montana today, ranked by live conditions.",
    whatItDoes:
      "A pipeline on my machine gathers river gauges, FWP closures, NWS forecasts, SNOTEL snowpack, fire perimeters, and avalanche zones into one versioned bundle. A rule engine scores stretches of river for fly fishing using flow, water temperature, and published restrictions, and every score comes with its reasons and a confidence level. Snowpack, fire, and avalanche data appear as map layers. I designed more activities and offline trip bundles but never built them.",
    howItConnects:
      "A scheduled task or the Refresh button runs the collectors. Each one uses a cache and runs on its own, so one failing source can't take down the rest. They write a single SQLite bundle, and the rule engine writes its scores back into it. A local Flask API reads only that bundle, never a live source, and serves the React interface, which exists so you can argue with the ranking. A separate daily script archives FWP closures.",
    whatWasHard:
      "Six live feeds are easy to put on a map and hard to use at a trailhead. Most of the work went into turning them into one ranked recommendation you can inspect, and into matching each stretch of river to the right gauge. A score based on the wrong gauge is worse than no score.",
  },
  {
    slug: "local-first-meeting-transcription",
    number: "08",
    title: "Local-First Meeting Transcription",
    description:
      "A meeting recorder that keeps the audio on the machine and transcribes it locally. Live transcription with Vosk, a refined pass with faster-whisper after the meeting, a review queue that reconciles the two, and structured notes written from the agreed transcript by whichever Ollama-compatible model you configure. FastAPI backend, React frontend.",
    reflection:
      "I expected the speech models to be most of the work. Most of it ended up in the review queue.",
    discipline: "Python · TypeScript · Speech",
    tagline: "Meetings transcribed on your own machine, with a review queue for when the two transcripts disagree",
    href: null,
    image: diagram("local-first-meeting-transcription"),
    problem:
      "Meeting audio that never leaves your machine, and a way to handle the fact that two transcripts of it won't agree.",
    whatItDoes:
      "A recorder on your machine captures the meeting from the microphone or a shared browser tab. It transcribes live with Vosk, then makes a second, more careful pass with faster-whisper once the meeting ends. The two transcripts are reconciled in a review queue. The agreed text goes to an Ollama-compatible model of your choice, local or hosted, which turns it into structured notes. The backend is FastAPI and the review interface is React.",
    howItConnects:
      "Audio stays on disk, alongside the transcripts in SQLite. The live model writes a first transcript during the meeting. Afterward, a second model writes a more careful transcript from the saved audio. In the review queue, the two are compared and a person settles the differences. Only the agreed transcript leaves the recorder, and only to the notes model you choose.",
    whatWasHard:
      "Two transcripts of the same audio disagree constantly. Handing the conflict to another model would only hide it, so the disagreements go to a review queue where a person resolves them.",
  },
];

export function getProjects(): Project[] {
  return projects;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
