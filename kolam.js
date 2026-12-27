/**
 * Pure puzzle logic (mirror curves). No DOM access.
 * A board of R x C dots uses doubled coordinates: width 2C, height 2R.
 * Dots sit at (odd, odd). Junctions are points where x + y is odd.
 */
export const NONE = 0, UPRIGHT = 1, FLAT = 2;

export const isInner = (lv, x, y) =>
  x > 0 && y > 0 && x < 2 * lv.cols && y < 2 * lv.rows && (x + y) % 2 === 1;

/** Every junction where a stone could sit. */
export function junctions(lv) {
  const out = [];
  for (let y = 1; y < 2 * lv.rows; y++)
    for (let x = 1; x < 2 * lv.cols; x++)
      if (isInner(lv, x, y)) out.push([x, y]);
  return out;
}

/**
 * Follow the line until every unit square is covered.
 * Each square holds exactly one diagonal segment, so squares identify segments.
 * @returns array of loops; each loop is an array of the junctions it passes.
 */
export function traceLoops(lv, stones) {
  const W = 2 * lv.cols, H = 2 * lv.rows, seen = new Set(), loops = [];
  for (let sy = 0; sy < H; sy++) for (let sx = 0; sx < W; sx++) {
    if (seen.has(sx + ',' + sy)) continue;
    const odd = (sx + sy) % 2 === 1;
    let x = odd ? sx : sx + 1, y = sy, dx = odd ? 1 : -1, dy = 1;
    const path = [];
    for (;;) {
      const square = Math.min(x, x + dx) + ',' + Math.min(y, y + dy);
      if (seen.has(square)) break;
      seen.add(square);
      x += dx; y += dy;
      path.push([x, y]);
      const stone = stones.get(x + ',' + y);
      if (x === 0 || x === W) dx = -dx;
      else if (y === 0 || y === H) dy = -dy;
      else if (stone === UPRIGHT) dx = -dx;
      else if (stone === FLAT) dy = -dy;
    }
    loops.push(path);
  }
  return loops;
}

/** The junctions changed by one tap (two on mirrored levels). */
export function partners(lv, x, y) {
  const mx = 2 * lv.cols - x;
  return lv.mirror && mx !== x ? [[x, y], [mx, y]] : [[x, y]];
}
