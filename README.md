# Kernal Krossword

A PopMash daily word game: guess the hidden 5-letter word in 6 tries.
One daily word for everyone (deterministic by local date), unlimited practice,
streaks, stats, shareable emoji result grid, colourblind colours option.

- Live target: https://kernalkrossword.pages.dev/
- Version: v1.0.0 (footer stamp + sw.js cache `kernalkrossword-v1.0.0`; bump both together)
- Single-file game in `index.html` (word lists embedded), plus `manifest.json`,
  `sw.js`, icons and `og-card.png`.
- Hosting: GitHub repo `kernal-krossword` + Cloudflare Pages project `kernalkrossword`,
  production branch `main`, no build command, output directory `/`.
- Analytics: invisible GoatCounter snippet + `?src=` first-touch source tagging.
