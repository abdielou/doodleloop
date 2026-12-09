[![Play doodleloop](doodleloop-preview.svg)](https://abdielou.github.io/doodleloop/)

# doodleloop

A tiny puzzle game based on a doodle I've drawn since I was a kid: one wiggly line that branches like coral and always closes on itself.

**Goal:** tap a spot inside the loop.

- Deeper inside scores more. Depth is how far you'd have to follow the gaps between branches to get out, so the deepest spot moves every round. Taps on the easy outer edge cost points.
- Faster taps get a bonus.
- Miss three times and it's game over.
- From level 9, small trap loops hide inside the doodle. Each has a small gap, so it isn't sealed, and tapping inside one is a miss. They start tiny and take up more of the doodle each level.

**[▶ Play it](https://abdielou.github.io/doodleloop/)** (works best on a phone)

## How the doodles are made
Every doodle is the outline of a randomly grown tree on a grid. The grid starts small and compact and stretches to fill the whole screen by level 8, with random bites taken out of its sides so every round has a different outline. The outline of a tree is always a single closed line that never crosses itself, so there's always exactly one inside.

## Files
- `index.html`: the whole game, no build step.
- `sw.js`, `manifest.webmanifest`, `icon*`: offline play and "Add to Home Screen". After the first visit the game opens with no network. Bump `VERSION` in `sw.js` when the shell files change.
- `doodleloop-preview.svg`: animated banner; regenerate with `node tools/make-preview.js`.
- `tests/loop-invariants.js`: checks that generated loops never cross.
