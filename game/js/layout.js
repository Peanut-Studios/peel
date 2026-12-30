// Which poster hangs where: every layer is tiled with the decade's bills; the ones worth keeping have fixed places.
import { COLS, ROWS, DECADES } from './data.js';
import { BILLS } from './bills.js';
import { KEEPERS } from './story.js';
import { rng } from './rng.js';

const cache = [];
// at[layer][cell] is an index into posters; posters: { x, y, w, h, art, id? }, art is an index into arts(d). Layer 0 is the oldest.
export function layout(d) {
  if (cache[d]) return cache[d]; const r = rng(1926 + d * 77); const D = DECADES[d]; const list = arts(d); const nb = BILLS[d].length; const at = []; const posters = []; const keepers = []; const mine = list.slice(nb); const used = [];
  mine.forEach((k, i) => { // later years hang higher; places are spread along the fence
    const q = (k.year - D.from) / Math.max(1, D.to - D.from); const layer = Math.max(1, Math.min(D.layers, 1 + Math.round(q * (D.layers - 1)))); let best = null; for (let t = 0; t < 60; t++) { const x = 1 + r.int(COLS - k.w - 2); const y = r.int(ROWS - k.h + 1); const gap = Math.min(99, ...used.map((u) => Math.max(Math.abs(u.x + u.w / 2 - x - k.w / 2) - (u.w + k.w) / 2, 0))); if (!best || gap > best.gap) best = { x, y, gap }; } const p = { x: best.x, y: best.y, w: k.w, h: k.h, art: nb + i, id: k.id, layer }; used.push(p); keepers.push(p);
  });
  for (let l = 0; l < D.layers; l++) {
    const m = new Int32Array(COLS * ROWS).fill(-1); const put = (p) => { const n = posters.push(p) - 1; for (let j = 0; j < p.h; j++) for (let i = 0; i < p.w; i++) m[(p.y + j) * COLS + p.x + i] = n; }; for (const k of keepers) if (k.layer === l + 1) put(k); const recent = [];
    for (let x = 0; x < COLS; x++) for (let y = 0; y < ROWS; y++) { if (m[y * COLS + x] >= 0) continue; let pick = -1; for (let t = 0; t < 40; t++) { const a = r.int(nb); const q = list[a]; if (x + q.w > COLS || y + q.h > ROWS || recent.slice(-9 + Math.floor(t / 5)).includes(a)) continue; let free = true; for (let j = 0; j < q.h && free; j++) for (let i = 0; i < q.w; i++) if (m[(y + j) * COLS + x + i] >= 0) { free = false; break; } if (free) { pick = a; break; } } if (pick < 0) pick = list.findIndex((q) => q.w === 1 && q.h === 1); recent.push(pick); put({ x, y, w: list[pick].w, h: list[pick].h, art: pick }); }
    at.push(m);
  }
  cache[d] = { at, posters, keepers }; return cache[d];
}
// Everything that has to be drawn for a decade: its bills, then its keepers.
export function arts(d) { return [...BILLS[d], ...KEEPERS.filter((k) => k.d === d)]; }
// Finds every bill a place in one picture of ax by ay sheets.
export function pack(list, ax, ay) {
  const used = new Uint8Array(ax * ay); const spot = []; for (const i of list.map((a, k) => k).sort((a, b) => list[b].h * 10 + list[b].w - list[a].h * 10 - list[a].w)) { const a = list[i]; let p = null; for (let y = 0; y <= ay - a.h && !p; y++) for (let q = 0; q <= ax - a.w && !p; q++) { let free = true; for (let v = 0; v < a.h && free; v++) for (let u = 0; u < a.w; u++) if (used[(y + v) * ax + q + u]) { free = false; break; } if (free) p = [q, y]; } if (!p) throw new Error(`no room for ${a.a}`); for (let v = 0; v < a.h; v++) for (let u = 0; u < a.w; u++) used[(p[1] + v) * ax + p[0] + u] = 1; spot[i] = p; } return spot;
}
