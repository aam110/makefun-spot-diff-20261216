# TWIN TILES — Pattern Parade

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/aam110/makefun-spot-diff-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/aam110/makefun-spot-diff-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Bounty: https://make.fun/bounty/best-spot-the-difference-game-20261216-0400

A cheerful spot-the-difference game set at a quilt-tile festival. Two
near-identical stitched tiles hang side by side — a kite meadow picnic, a
harbor at flag morning, a garden tea party, and a lantern market at noon.
Somewhere in each pair, little details have quietly changed. Find them all
before the timer bar runs out!

## How to play

- **Click a difference on either tile** — left or right, both count. Found
  spots get a pulsing stitched ring and a check on both tiles, and the
  checklist at the bottom names what you found.
- **4 levels, 39 differences**: Kite Meadow Picnic (8), Harbor Flag Morning
  (9), Garden Tea Party (10), Lantern Market Noon (12). The big red counter
  always shows how many are left to find.
- **Scoring**: +100 per find, plus a combo bonus when you find spots in
  quick succession. A wrong click costs −25 points and −5 seconds.
- **Hints**: 3 per level (button or `H`) ring one hiding difference for
  −50 points, with a short cooldown between hints.
- **Timer**: each level has its own clock; the bar turns red under 20
  seconds. Beat the clock for a time bonus and up to three stars; run out
  and you can retry instantly.
- **Keys**: `H` hint · `R` restart · `N` next level · `1`–`4` jump to a
  level · `P`/`Esc` pause · `M` mute.

## Running it

Serve the `game/` folder with any static file server and open
`game/index.html` in a desktop browser. No build step, no network requests:
all art is procedural Canvas 2D and all sound is WebAudio oscillators, so
there are no image, font, or audio files at all.

`main.ts` (Node 22, standard library only) hands the entry in: it copies
`game/` and `screenshots/` to `MAKEFUN_OUTPUT_DIR` (or `/output`) and writes
`dossier.json` via `buildDossier` from `vendor/makefun-game.ts`.

## Layout

- `game/index.html` + `game/style.css` — quilt-festival HUD: counter pill,
  timer bar, found pips, level chips, checklist footer
- `game/src/scenes.js` — the four tile pairs; each difference is one
  conditional in the drawing code, so both tiles always agree
- `game/src/render.js` — shared drawing primitives (kites, boats, lanterns…)
- `game/src/game.js` — state, scoring, combo, hints, timer, overlays
- `game/src/audio.js` — WebAudio blips: find arpeggio, wrong buzz, fanfare
- `screenshots/` — four real renders of the game itself
