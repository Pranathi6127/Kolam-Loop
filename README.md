# Kolam Loop

A Pongal puzzle game: join every line of a kolam into one unbroken loop before sunrise.

**Play:** file:///C:/Users/klpra/Downloads/Kolam%20Loop_%20a%20Pongal%20puzzle.html

![A level at the start, with separate coloured loops](docs/start.png)

## Contents
[Overview](#overview-and-objectives) · [Theme](#festival-theme-and-concept) · [Gameplay](#features-and-gameplay) · [Technology](#technology-stack-and-tools) · [Architecture](#architecture-and-project-structure) · [Setup](#installation-and-running) · [Screenshots](#screenshots) · [Credits](#credits-and-references) · [License](#license)

## Overview and objectives
Kolam Loop is a browser puzzle game for desktop and mobile. Its objectives are to:
- turn a traditional art form into an original puzzle mechanic;
- be learnable in one tap, with difficulty growing over 10 levels;
- stay small, readable and free of runtime dependencies.

## Festival theme and concept
Pongal is the harvest festival of Tamil Nadu, celebrated in mid-January. Households draw *kolam*, patterns in rice flour around a grid of dots, at their doorsteps. In this game each level is one kolam. The background warms from night to dawn across the levels, ending with "Surya Pongal", named for the day dedicated to the Sun.

## Features and gameplay
**Goal:** make the whole kolam a single white loop.

| Action | Result |
|---|---|
| Tap a ring | Place an upright stone; lines bounce off it |
| Tap again | Turn the stone flat |
| Tap a third time | Remove the stone |
| Undo / Clear | Step back / restart the level |

- **Coloured loops** show which lines are still separate.
- **Mirrored levels** place every stone symmetrically.
- **Wet floor** (blue) cannot hold a stone.
- **Flowers:** 3 for matching the minimum stone count, 2 for up to two extra, 1 otherwise.
- Level select, sound effects, keyboard controls (Tab, Enter, Space) and saved progress.

| # | Level | Grid | Twist | Fewest stones |
|---|---|---|---|---|
| 1 | First light | 2×2 | | 1 |
| 2 | Doorstep | 3×3 | | 2 |
| 3 | Long mat | 2×4 | | 1 |
| 4 | Courtyard | 4×4 | | 3 |
| 5 | Twin lamps | 3×3 | Mirror | 2 |
| 6 | Sugarcane | 4×4 | Mirror | 3 |
| 7 | Spilled water | 3×3 | Wet | 2 |
| 8 | After the rain | 4×4 | Wet | 3 |
| 9 | Festival street | 4×6 | Mirror, wet | 1 |
| 10 | Surya Pongal | 6×6 | Mirror, wet | 5 |

## Technology stack and tools
| Use | Technology |
|---|---|
| Game | HTML5, CSS3, JavaScript (ES modules) |
| Graphics | SVG generated at runtime |
| Sound | Web Audio API |
| Progress | `localStorage` |
| Level tooling | Node.js 18+ |
| Hosting | GitHub Pages |
| Assistance | Claude (AI) for code and documentation |

## Architecture and project structure
```
kolam-loop/
├── index.html            page structure
├── src/
│   ├── kolam.js          puzzle logic, no DOM access
│   ├── main.js           rendering, input, sound, progress
│   ├── levels.js         generated level data
│   └── style.css         visual design
├── tools/build-levels.js level definitions and solver
├── docs/                 screenshots and design notes
├── package.json
└── LICENSE
```
Data flows one way: **input → stone map → `traceLoops()` → SVG render → win check.** See [docs/DESIGN.md](docs/DESIGN.md) for the algorithm.

## Installation and running
You need Git, plus Node.js 18+ for the local server.
```bash
git clone https://github.com/pranathi6127/kolam-loop.git
cd kolam-loop
npm start          # open the address it prints
```
`npm start` downloads the `serve` tool on first use. Opening `index.html` directly will not work, because ES modules need a server.

To change levels, edit `tools/build-levels.js`, then run `npm run levels`. The build fails if a level has no solution.

**Deployment:** in GitHub, Settings → Pages → Deploy from a branch → `main`, `/ (root)`.

## Screenshots
| Start | Solved | Mirrored with wet floor |
|---|---|---|
| ![Start](docs/start.png) | ![Solved](docs/solved.png) | ![Mirrored level](docs/mirror.png) |

## Credits and references
- Fonts: [Kavivanar](https://fonts.google.com/specimen/Kavivanar) and [Mukta Malar](https://fonts.google.com/specimen/Mukta+Malar), Google Fonts (SIL OFL).
- Background: [Kolam](https://en.wikipedia.org/wiki/Kolam), [Pongal](https://en.wikipedia.org/wiki/Pongal_(festival)) and [mirror curves](https://en.wikipedia.org/wiki/Mirror_curve).
- No external images or audio files; graphics and sounds are generated in code.

## License
Released under the [MIT License](LICENSE).

