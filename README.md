# Kernal Krossword

A PopMash daily mini crossword: a fresh 5x5 grid every day (deterministic by
local date, Daily #1 = Dec 24, 2026), Across and Down clues, check/reveal
help, timer, mistakes, streaks, shareable result text, and unlimited practice.
Puzzles are generated from a hand-curated word/clue bank and every grid in the
cycle is verified valid (crossings match, every entry clued).

- Live: https://kernalkrossword.pages.dev/
- Version: v1.1.8 (footer stamp + sw.js cache `kernalkrossword-v1.1.8`; bump both together)
- Single-file game in `index.html` (puzzle set embedded), plus `manifest.json`,
  `sw.js`, SVG icons and `og-card.svg`.
- Hosting: GitHub repo `kernal-krossword` + Cloudflare Pages project
  `kernalkrossword`, production branch `main`, no build command, output `/`.
- Analytics: invisible GoatCounter snippet + `?src=` first-touch source tagging.
