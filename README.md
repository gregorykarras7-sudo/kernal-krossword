# Kernal Krossword


**v1.3.7:** 🏆 **Leaderboard win prompt** — after a win the game asks if you want to save your score to the leaderboard; Yes lets you fill in your username (prefilled if you have one), saves it and puts you on the board; No thanks and nothing is published. Asked every win, even if you're already on the board. Leaderboard medals: 👑 1st, 🥈 2nd, 🥉 3rd, 🏆 for the rest.
**v1.3.6:** 📧 Support & Suggest forms also send a backup copy to the PopMash backup folder.
**v1.3.5:** 🔊 **Narrator learns How to Play + Rules** — tapping Narrate on the welcome now speaks How to Play, Rules and Good to Know in full (not just the slide on screen); flipping slides no longer stops it, a stuck/silent utterance is skipped after ~8s so narration keeps going, and poor network voices fall back to the device default voice.

**v1.3.4:** 🩹 **Freeze fix** — the 🔊 Sound toggle repainted its label on every page change, which retriggered itself forever and could freeze the game blank on open. It now only touches the page when the label actually changes.

**v1.3.3:** 🔊 Narrate fixed on phones (Android Chrome was cancelling the speech before it started) + 🔊 Sound: ON/OFF master switch on the main window — music and effects at a comfortable volume, remembered; Narrate still speaks when tapped.
**v1.3.1:** ❤️ Donate button at the bottom — popmashgames@gmail.com, with a thank-you message: it helps keep these games free and supports local families in the developer's area.
**v1.3.0:** 💬 Support & Feedback + 💡 Suggest a Game popups fixed — real buttons (not mail links), direct tap handling, centred form that always shows; Send auto-emails popmashgames@gmail.com with thank-you.
**v1.2.8:** 💬 Support & Feedback + 💡 Suggest a Game popups with fill-out fields; Send automatically emails popmashgames@gmail.com and shows a thank-you message (email/copy fallback if auto-send fails).

A PopMash daily mini crossword: mixed sizes (4x4, 4x5, 5x4, 5x5, 5x6, 6x5),
Daily #1 = Dec 24, 2026, deterministic by local date. The 590-puzzle cycle is
shuffled and interleaved by size, so no Daily repeats until every puzzle has
run once (~19 months). Practice uses a persisted shuffled bag per size filter,
also with no repeats until the bag empties. Across/Down clues, check/reveal,
timer, mistakes, streaks and shareable results. Puzzles are generated from a
hand-curated word/clue bank (bank.json) and every grid is verified valid:
crossing letters consistent, every entry a real clued word, no duplicate
answers within a grid.

- Live: https://kernalkrossword.pages.dev/
- Version: v1.3.3 (footer stamp + sw.js cache `kernalkrossword-v1.3.3`; bump both together)
- Single-file game in `index.html` (puzzle set embedded), plus `manifest.json`,
  `sw.js`, SVG icons and `og-card.svg`.
- Hosting: GitHub repo `kernal-krossword` + Cloudflare Pages project
  `kernalkrossword`, production branch `main`, no build command, output `/`.
- Analytics: invisible GoatCounter snippet + `?src=` first-touch source tagging.

**v1.3.2:** 🔊 Narrate button in How to Play / Rules (and the welcome slides) — tap to hear the rules read aloud, tap again to stop.
