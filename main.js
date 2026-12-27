import { traceLoops, junctions, partners, NONE } from './kolam.js';
import { LEVELS } from './levels.js';

const $ = id => document.getElementById(id);
const COLOURS = ['#ffd23f', '#7ee0c3', '#ff9ecb', '#9fd0ff', '#c6f16d', '#ffb37a'];
const UNIT = 50;
let index = 0, stones = new Map(), history = [], solved = false, muted = false, audio;

const store = {
  get() { try { return JSON.parse(localStorage.getItem('kolam-loop')) || {}; } catch { return {}; } },
  set(v) { try { localStorage.setItem('kolam-loop', JSON.stringify(v)); } catch { /* private mode */ } }
};

function tone(freq, length = 0.12) {
  if (muted) return;
  audio ||= new AudioContext();
  const osc = audio.createOscillator(), gain = audio.createGain();
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.12, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + length);
  osc.connect(gain).connect(audio.destination);
  osc.start(); osc.stop(audio.currentTime + length);
}

/** Smooth path: curve through each junction, from segment midpoint to midpoint. */
function pathData(loop) {
  const mid = (a, b) => `${(a[0] + b[0]) * UNIT / 2} ${(a[1] + b[1]) * UNIT / 2}`;
  const n = loop.length;
  let d = 'M' + mid(loop[n - 1], loop[0]);
  loop.forEach((p, i) => { d += `Q${p[0] * UNIT} ${p[1] * UNIT} ${mid(p, loop[(i + 1) % n])}`; });
  return d + 'Z';
}

function render() {
  const lv = LEVELS[index], W = 2 * lv.cols * UNIT, H = 2 * lv.rows * UNIT;
  const loops = traceLoops(lv, stones);
  let svg = '';
  for (let r = 0; r < lv.rows; r++) for (let c = 0; c < lv.cols; c++)
    svg += `<circle class="dot" cx="${(2 * c + 1) * UNIT}" cy="${(2 * r + 1) * UNIT}" r="7"/>`;
  loops.forEach((loop, i) => {
    const colour = loops.length === 1 ? '#fff8ea' : COLOURS[i % COLOURS.length];
    svg += `<path class="line" stroke="${colour}" d="${pathData(loop)}"/>`;
  });
  for (const [x, y] of junctions(lv)) {
    const key = x + ',' + y, px = x * UNIT, py = y * UNIT, type = stones.get(key) || NONE;
    if (lv.wet.includes(key)) { svg += `<ellipse class="wet" cx="${px}" cy="${py}" rx="20" ry="15"/>`; continue; }
    const w = type === 1 ? 12 : 44, h = type === 1 ? 44 : 12;
    svg += `<g class="spot" tabindex="0" role="button" data-key="${key}" aria-label="Column ${x}, row ${y}: ${['empty', 'upright stone', 'flat stone'][type]}">
      <circle class="hit" cx="${px}" cy="${py}" r="30"/>` +
      (type ? `<rect class="stone" x="${px - w / 2}" y="${py - h / 2}" width="${w}" height="${h}" rx="6"/>`
            : `<circle class="ring" cx="${px}" cy="${py}" r="8"/>`) + '</g>';
  }
  const board = $('board');
  board.setAttribute('viewBox', `-16 -16 ${W + 32} ${H + 32}`);
  board.innerHTML = svg;
  $('status').textContent = `${loops.length} ${loops.length === 1 ? 'loop' : 'loops'}. Stones ${stones.size}, best ${lv.par}.`;
  if (loops.length === 1 && !solved) win(lv);
}

function win(lv) {
  solved = true;
  const flowers = stones.size <= lv.par ? 3 : stones.size <= lv.par + 2 ? 2 : 1;
  const save = store.get();
  save[index] = Math.max(save[index] || 0, flowers);
  store.set(save);
  [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.3), i * 110));
  const last = index === LEVELS.length - 1;
  $('result').textContent = `${'✿'.repeat(flowers)} ${last ? 'Happy Pongal! The sun is up.' : 'One unbroken kolam.'}`;
  $('next').textContent = last ? 'Play from the start' : 'Next kolam';
  $('next').hidden = false;
  drawMenu();
}

function tap(key) {
  if (solved) return;
  const lv = LEVELS[index], [x, y] = key.split(',').map(Number);
  const type = ((stones.get(key) || NONE) + 1) % 3;
  history.push(new Map(stones));
  for (const cell of partners(lv, x, y).map(String)) {
    if (lv.wet.includes(cell)) continue;
    if (type) stones.set(cell, type); else stones.delete(cell);
  }
  tone(300 + type * 90);
  render();
}

function load(i) {
  index = i; stones = new Map(); history = []; solved = false;
  const lv = LEVELS[i];
  $('name').textContent = `${i + 1}. ${lv.name}`;
  $('hint').textContent = lv.hint;
  $('result').textContent = '';
  $('next').hidden = true;
  document.body.style.setProperty('--dawn', i / (LEVELS.length - 1));
  drawMenu(); render();
}

function drawMenu() {
  const save = store.get();
  $('menu').innerHTML = LEVELS.map((lv, i) =>
    `<button data-level="${i}" aria-current="${i === index}" title="${lv.name}">${i + 1}<small>${'✿'.repeat(save[i] || 0)}</small></button>`).join('');
}

$('board').addEventListener('click', e => { const s = e.target.closest('.spot'); if (s) tap(s.dataset.key); });
$('board').addEventListener('keydown', e => {
  const s = e.target.closest('.spot');
  if (!s || (e.key !== 'Enter' && e.key !== ' ')) return;
  e.preventDefault(); tap(s.dataset.key);
  $('board').querySelector(`[data-key="${s.dataset.key}"]`)?.focus();
});
$('menu').addEventListener('click', e => { const b = e.target.closest('button'); if (b) load(+b.dataset.level); });
$('undo').onclick = () => { if (!solved && history.length) { stones = history.pop(); render(); } };
$('reset').onclick = () => load(index);
$('sound').onclick = () => { muted = !muted; $('sound').textContent = muted ? 'Sound off' : 'Sound on'; };
$('next').onclick = () => load((index + 1) % LEVELS.length);
load(0);
