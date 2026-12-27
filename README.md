# Kolam-Loop
A Pongal puzzle game: place stones to join every line of a kolam into one unbroken loop before sunrise. Built with vanilla JavaScript and SVG.
A Pongal puzzle game: join every line of a kolam into one unbroken loop before sunrise.

**Play:** file:///C:/Users/klpra/Downloads/Kolam%20Loop_%20a%20Pongal%20puzzle.html

## Objective
Turn a traditional art into a calm, logical puzzle that anyone can learn in one tap.

## Festival and concept
Pongal is the harvest festival of Tamil Nadu, celebrated in mid-January. Homes are decorated with *kolam*, patterns drawn in rice flour around a grid of dots. Each of the 10 levels is one kolam, and the sky moves from night to dawn as you progress towards Surya Pongal.

## Gameplay
- Tap a ring between dots to place a stone; the line bounces off it.
- Tap again to turn the stone, and a third time to remove it.
- Loops are colour coded. Win when the whole kolam is one white loop.
- **Mirrored levels:** stones are placed symmetrically.
- **Wet floor:** blue patches cannot hold stones.
- **Flowers:** 3 for the fewest stones, 2 for up to two extra, otherwise 1.
- Undo, clear, level select, sound, keyboard play and saved progress.

## Technology
HTML, CSS, JavaScript (ES modules), SVG, Web Audio API. Node.js for level generation. No runtime dependencies or build step.

## Architecture
| Path | Responsibility |
|---|---|
| `index.html` | Page structure |
| `src/kolam.js` | Pure puzzle logic (line tracing, symmetry) |
| `src/main.js` | Rendering, input, sound, progress |
| `src/levels.js` | Generated level data |
| `src/style.css` | Visual design |
| `tools/build-levels.js` | Level definitions and brute-force solver |

The line is modelled as a *mirror curve*: it travels diagonally between dots and reflects off borders and stones. The solver checks that every level is solvable and computes the minimum stone count.

## Setup
```bash
git clone https://github.com/<your-username>/kolam-loop.git
cd kolam-loop
npm start          # serves the game locally
npm run levels     # rebuilds level data after editing
```
Opening `index.html` directly will not work, because ES modules need a server.

## Screenshots
<!-- Add docs/start.png and docs/solved.png, then link them here -->

## Credits
- Fonts: Kavivanar and Mukta Malar (Google Fonts, SIL OFL).
- Kolam and mirror curves are traditional and mathematical ideas; the code and levels were written for this project.
- Developed with the help of an AI assistant (Claude).

## License
MIT
