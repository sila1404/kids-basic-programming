# Silly Robots 🤖

A playful teaching website for a **6-week unplugged programming course for kids aged 5–7**.
It teaches computational thinking — exact instructions, programs, bugs, debugging, loops, and
patterns — through floor games in the classroom and interactive robots on screen.

## What's inside

- **Home page** — the six-week journey, the six vocabulary words, and notes for the grown-up
- **Lessons 1–6** — each with:
  - a **"Teach it" slideshow** (`/lessons/n/teach/`) — big kid-facing slides the teacher can
    project to introduce the lesson: the big idea, new word cards, questions for the class,
    arrow-card examples, and **live robot demos** (the class watches a program run card by
    card — including spot-the-bug demos where kids tap the wrong card to fix it) — with a
    "teacher says" script line under each slide (hidden by default), fullscreen mode, and
    arrow-key / clicker navigation
  - an interactive robot activity (drive the robot, write arrow-card programs, hunt bugs,
    use the repeat card, plan through obstacles, build your own maze)
  - the full 30–40 minute floor-game plan (warm-up, main games, wrap-up)
- **Playground** — free play with everything unlocked (big maze, repeat card, maze builder)
- **Progress stars** — when the robot reaches the star on a lesson's maze, that lesson is
  marked done (saved per browser). A quiet *"start fresh — clear all stars"* button in the
  footer resets progress for a new class.

## Running the site

```sh
npm install     # first time only
npm run dev     # start the dev server at http://localhost:4321
```

Other commands:

```sh
npm run build     # build the static site into dist/
npm run preview   # preview the production build locally
```

## Deploying to Cloudflare

The site deploys to Cloudflare as a Worker with static assets (config in `wrangler.jsonc`):

```sh
npx wrangler login   # first time only — opens the browser to authorize
npm run deploy       # builds the site and uploads dist/
```

The first deploy prints your site's `*.workers.dev` URL. A custom domain can be added later
in the Cloudflare dashboard under the worker's settings.

> Note for this machine: if `npm install` ever fails while building `sharp`, run
> `SHARP_IGNORE_GLOBAL_LIBVIPS=1 npm install` instead (the system-wide libvips confuses
> sharp's installer).

## Tech notes

- Built with [Astro](https://astro.build) — fully static output, no backend needed
- No frameworks or runtime dependencies: the interactive widgets are vanilla JS in
  Astro component scripts
- Progress is stored in `localStorage` under the key `silly-robots-progress` —
  per browser, per device
- Design system lives in `src/styles/tokens.css` (colors, type, spacing, motion)

## Project layout

```
src/
  layouts/              Base (nav + footer) and Lesson page shells
  components/           RobotMaze, LoopDance, PatternGame
  pages/                index, lessons/1–6, playground
  styles/               design tokens + global styles
```

## After week six

Kids who finish the course are ready for ScratchJr (tablet) or Code.org Course A
(any computer) — the ideas transfer directly.
