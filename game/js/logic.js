// The rules: a fence with paper on it, what comes off, what it pays, what the goats eat. No DOM, no Math.random.
import { COLS, ROWS, SUB, PH, W, H, GW, GH, PER, DECADES, SHEETS, TOOLS, TOOL, SOAK_PULLS, RELEASE, LAG, STREAK_MAX } from './data.js';
import { layout } from './layout.js';
import { KEEPERS, THREADS } from './story.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)); const num = (v, d = 0, a = 0, b = 1e15) => (Number.isFinite(v) ? clamp(v, a, b) : d);
const later = DECADES.map((_, i) => DECADES.slice(i + 1).reduce((a, d) => a + d.layers * COLS * ROWS, 0));
export const at = (x, y) => clamp(Math.floor(y * SUB), 0, GH - 1) * GW + clamp(Math.floor(x * SUB), 0, GW - 1);

export class Game {
  constructor() {
    this.d = 0; this.h = new Uint8Array(GW * GH).fill(DECADES[0].layers); this.sum = this.h.length * DECADES[0].layers; this.money = 0; this.earned = 0; this.lv = Object.fromEntries(TOOLS.map((t) => [t.id, 0])); this.found = []; this.hand = 0; this.eaten = 0; this.pulls = 0; this.tears = 0; this.best = 0; this.streak = 0; this.time = 0; this.goats = []; this.wet = null; this.charge = 0; this.pull = null; this.big = null; this.over = false; this.ended = false; this.queue = []; this.dirty = null; this.seen = {};
  }
  get dec() { return DECADES[this.d]; }
  get map() { return layout(this.d); }
  get left() { return this.over ? 0 : Math.ceil(this.sum / PER) + later[this.d]; }
  get share() { return this.sum / (GW * GH * this.dec.layers); } // how much of this decade still hangs
  get ready() { return !this.over && this.share <= this.val('back'); }
  get tooHeavy() { return Math.max(0, Math.ceil(this.sum / PER - this.val('back') * COLS * ROWS * this.dec.layers)); }
  val(id) { return TOOL[id].v[this.lv[id]]; }
  cost(id) { return TOOL[id].cost[this.lv[id]]; } // undefined at the last level
  open(id) { const t = TOOL[id]; return this.d >= (t.from || 0) && (!t.needs || this.lv[t.needs] > 0); }
  buy(id) { const c = this.cost(id); if (!this.open(id) || !c || this.money < c) return false; this.money -= c; this.lv[id]++; if (id === 'goats') this.goats.push({ x: 2 + ((this.goats.length * 29) % 70), t: 0, go: null, dir: 1 }); if (id === 'bucket' && this.lv.bucket === 1) this.charge = this.soakNeed; this.emit('buy', { id }); return true; }
  get streakPay() { return 1 + Math.min(STREAK_MAX, this.streak) * 0.05; }
  get price() { return this.dec.pay * this.val('dealer') * (1 + 0.01 * this.found.length + 0.05 * this.threads.length); }
  get threads() { return THREADS.filter((t) => t.all.every((id) => this.found.includes(id))).map((t) => t.id); }
  has(id) { return this.found.includes(id); }
  emit(type, more = {}) { this.queue.push({ type, ...more }); }
  drain() { const q = this.queue; this.queue = []; return q; }
  touch(x0, y0, x1, y1) { const a = this.dirty; this.dirty = a ? [Math.min(a[0], x0), Math.min(a[1], y0), Math.max(a[2], x1), Math.max(a[3], y1)] : [x0, y0, x1, y1]; }

  // ---------------------------------------------------------------- pulling
  soaked(x, y) { const w = this.wet; return !!w && w.pulls > 0 && Math.hypot(x - w.x, y - w.y) <= w.r; }
  // What a pull from here in this direction takes hold of. Whatever is pasted on the sheet under the hand comes along, as far as the strength goes.
  plan(x, y, nx = 1, ny = 0, base = null) {
    if (this.over || x < 0 || y < 0 || x >= W || y >= H) return null; const top = this.h[at(x, y)]; const cx = Math.floor(x); const cy = Math.floor(y / PH);
    const p = top ? this.map.posters[this.map.at[top - 1][cy * COLS + cx]] : { x: cx, y: cy, w: 1, h: 1 }; const [gw, gh] = this.val('grip'); const w = Math.min(COLS, Math.max(p.w, gw)); const h = Math.min(ROWS, Math.max(p.h, gh)); let x0; let y0;
    if (Math.abs(nx) >= Math.abs(ny)) { x0 = nx > 0 ? p.x : p.x + p.w - w; y0 = p.y - Math.floor((h - p.h) / 2); } else { y0 = ny > 0 ? p.y : p.y + p.h - h; x0 = p.x - Math.floor((w - p.w) / 2); }
    x0 = clamp(x0, 0, COLS - w); y0 = clamp(y0, 0, ROWS - h); const wet = this.soaked(x, y); const arm = this.val('arm') * (wet ? 2 : 1); const low = base === null ? Math.max(0, top - 1) : base; const r = { x0, y0: y0 * PH, x1: x0 + w, y1: (y0 + h) * PH, base: low, arm, wet }; let n = 0; let most = 0;
    for (let j = r.y0 * SUB; j < r.y1 * SUB; j++) for (let i = r.x0 * SUB; i < r.x1 * SUB; i++) { const v = this.h[j * GW + i]; const t = v - after(v, low, arm); n += t; if (t > most) most = t; } r.sheets = n / PER; r.most = most; return r;
  }
  grab(x, y, nx, ny, base = null) {
    const l = Math.hypot(nx, ny) || 1; const n = { x: nx / l, y: ny / l }; const r = this.plan(x, y, n.x, n.y, base); if (!r || r.sheets < 0.04) return null; const q = [[r.x0, r.y0], [r.x1, r.y0], [r.x0, r.y1], [r.x1, r.y1]].map(([a, b]) => a * n.x + b * n.y); r.n = n; r.min = Math.min(...q); r.E = Math.max(...q) - r.min; r.f = 0; r.want = 0; r.tug = 0; this.pull = r; return r;
  }
  // The hand has moved `drag` along the pull. Returns 'off', 'tear' or ''.
  // Small steps, so that a slow screen feels the same: in one long step the paper would catch up with a jerk before it could tear.
  draw(drag, dt) { const n = Math.max(1, Math.ceil(dt * 60 - 0.01)); let r = ''; for (let i = 0; i < n && !r && this.pull; i++) r = this.drawStep(drag, dt / n); return r; }
  drawStep(drag, dt) {
    const p = this.pull; if (!p) return ''; p.want = Math.max(0, drag); const v = this.val('water') * (p.wet ? 1.6 : 1); p.f = Math.max(0, Math.min(p.want, p.f + v * dt)); if (p.want < p.f) p.f = p.want; const lag = Math.min(p.want, p.E * RELEASE + 1) - p.f; p.tug = clamp(lag / LAG, 0, 1); if (p.f >= p.E * RELEASE) return this.off(p.E + 1, false); if (lag > LAG && !p.wet && p.f > 0.15) return this.off(p.f, true); return '';
  }
  letGo() { const p = this.pull; if (!p) return ''; if (p.f < p.E * 0.3) { this.pull = null; return 'back'; } return this.off(p.f, false, true); }
  off(front, torn, half = false) {
    const p = this.pull; this.pull = null; let n = 0; let most = 0; const f = p.min + front;
    for (let j = p.y0 * SUB; j < p.y1 * SUB; j++) for (let i = p.x0 * SUB; i < p.x1 * SUB; i++) { if (((i + 0.5) / SUB) * p.n.x + ((j + 0.5) / SUB) * p.n.y > f) continue; const k = j * GW + i; const v = this.h[k]; const w = after(v, p.base, p.arm); n += v - w; if (v - w > most) most = v - w; this.h[k] = w; }
    this.sum -= n; this.touch(p.x0, p.y0, p.x1, p.y1); const s = n / PER; this.pulls++; if (torn) { this.tears++; this.streak = Math.floor(this.streak / 2); } else if (!half) this.streak++; if (this.wet && p.wet) { this.wet.pulls--; if (this.wet.pulls <= 0) this.wet = null; } const got = s * this.price * this.streakPay; this.earn(got); this.hand += s; if (s > this.best) this.best = s; if (this.lv.bucket) this.charge = Math.min(this.soakNeed, this.charge + s);
    this.last = { ...p, sheets: s, most, got, torn, half, front: Math.min(front, p.E) }; this.emit('off', { sheets: s, most, got, torn, half, x: (p.x0 + p.x1) / 2, y: (p.y0 + p.y1) / 2 }); this.look(p.x0, p.y0, p.x1, p.y1); this.check(); return torn ? 'tear' : 'off';
  }
  earn(v) { this.money += v; this.earned += v; }
  check() { if (this.ready && !this.seen[this.d]) { this.seen[this.d] = 1; this.emit('loose'); } }
  // Posters worth keeping: found once half of one is off the wall.
  look(x0, y0, x1, y1) { for (const k of this.map.keepers) { if (this.has(k.id) || k.x >= x1 || k.x + k.w <= x0 || k.y * PH >= y1 || (k.y + k.h) * PH <= y0) continue; let n = 0; for (let j = k.y * PH * SUB; j < (k.y + k.h) * PH * SUB; j++) for (let i = k.x * SUB; i < (k.x + k.w) * SUB; i++) if (this.h[j * GW + i] < k.layer) n++; if (n >= (k.w * k.h * PER) / 2) this.keep(k.id, k.x + k.w / 2, (k.y + k.h / 2) * PH); } }
  keep(id, x, y) { if (this.has(id)) return; const was = this.threads; this.found.push(id); this.emit('keep', { id, x, y, thread: this.threads.find((t) => !was.includes(t)) }); }

  // ---------------------------------------------------------------- the coat of paint: everything left comes down with it
  startBig() { if (!this.ready || this.big) return false; this.pull = null; this.big = { f: 0, v: 0 }; return true; }
  drawBig(speed, dt) { const b = this.big; if (!b) return ''; b.v += (clamp(speed, 0, 1) * 15 - b.v) * Math.min(1, dt * 5); b.f += b.v * dt; if (b.f < W) return ''; this.big = null; const s = this.sum / PER; this.hand += s; this.earn(s * this.price); for (const k of this.map.keepers) this.keep(k.id, k.x, k.y); this.wet = null; const d = this.d; if (d === DECADES.length - 1) { this.over = true; this.sum = 0; this.h.fill(0); } else { this.d++; this.h.fill(this.dec.layers); this.sum = this.h.length * this.dec.layers; } this.touch(0, 0, W, H); for (const g of this.goats) { g.go = null; g.t = 0; } this.emit('decade', { d, sheets: s }); return 'down'; }

  // ---------------------------------------------------------------- bucket
  get soakNeed() { return Math.round(COLS * ROWS * this.dec.layers * 0.07); }
  soak(x, y) { if (!this.lv.bucket || this.charge < this.soakNeed || this.wet) return false; this.charge = 0; this.wet = { x: clamp(x, 0, W), y: clamp(y, 0, H), r: this.val('bucket') / 2 + 0.6, pulls: SOAK_PULLS }; this.emit('soak'); return true; }

  // ---------------------------------------------------------------- goats. They leave alone what is worth keeping.
  floorAt(c, r) { let f = 0; for (const k of this.map.keepers) if (!this.has(k.id) && c >= k.x && c < k.x + k.w && r >= k.y && r < k.y + k.h && k.layer > f) f = k.layer; return f; }
  hungry(c, r) { const m = (Math.floor((r + 0.5) * PH * SUB) * GW) + Math.floor((c + 0.5) * SUB); return this.h[m] > this.floorAt(c, r); }
  tick(dt) {
    this.time += dt; if (this.over || this.big) return; const [reach, bite] = this.val('crate');
    for (const g of this.goats) {
      if (!g.go) { let best = null; let bd = 1e9; const c0 = Math.floor(g.x); for (let k = 0; k < COLS && bd > k; k++) for (const c of k ? [c0 + k, c0 - k] : [c0]) { if (c < 0 || c >= COLS || this.goats.some((o) => o !== g && Math.abs((o.go ? o.go.c + 0.5 : o.x) - c - 0.5) < 1.6)) continue; for (let r = ROWS - 1; r >= ROWS - reach; r--) if (this.hungry(c, r)) { const s = k + (ROWS - 1 - r) * 0.3 - this.h[(Math.floor((r + 0.5) * PH * SUB) * GW) + Math.floor((c + 0.5) * SUB)] * 0.12; if (s < bd) { bd = s; best = { c, r }; } } } if (!best) { g.idle = true; continue; } g.idle = false; g.go = best; g.t = 0; }
      const tx = g.go.c + 0.5; const dx = tx - g.x; if (Math.abs(dx) > 0.12) { g.dir = Math.sign(dx); g.x += clamp(dx, -2.2 * dt, 2.2 * dt); g.eating = false; continue; } g.eating = true; g.t += dt; if (g.t < 1.5) continue; g.t = 0; const { c, r } = g.go; this.nibble(g, c, r, bite); if (!this.hungry(c, r)) g.go = null;
    }
  }
  nibble(g, c, r, bite) { const cx = (c + 0.5) * SUB; const cy = (r + 0.5) * PH * SUB; let n = 0; const s = g.x * 3.7 + this.eaten; const R = SUB * 0.86; for (let j = Math.max(0, Math.floor(cy - R)); j < Math.min(GH, cy + R); j++) for (let i = Math.max(0, Math.floor(cx - R)); i < Math.min(GW, cx + R); i++) { const a = Math.atan2(j + 0.5 - cy, i + 0.5 - cx); if (Math.hypot(i + 0.5 - cx, j + 0.5 - cy) > R * (0.86 + 0.14 * Math.sin(a * 5 + s))) continue; const k = j * GW + i; const fl = this.floorAt(Math.floor(i / SUB), Math.floor(j / SUB / PH)); const v = Math.max(Math.min(this.h[k], fl), this.h[k] - bite); n += this.h[k] - v; this.h[k] = v; } this.sum -= n; const q = n / PER; this.eaten += q; this.earn(q * this.price); this.touch(c - 0.5, r * PH - 0.5, c + 1.5, (r + 1) * PH + 0.5); this.emit('bite', { x: g.x, y: (r + 0.5) * PH, sheets: q }); this.check(); }
  absent(sec) { const was = this.sum; const m = this.money; const t = this.time; for (let i = 0, n = Math.min(sec, 1200) / 0.1; i < n && !this.over; i++) this.tick(0.1); this.time = t; this.drain(); return { sheets: Math.round((was - this.sum) / PER), money: this.money - m }; }
  finish() { if (!this.over || this.ended) return false; this.ended = true; this.emit('end'); return true; }

  // ---------------------------------------------------------------- saves
  toJSON() { const run = []; let v = this.h[0]; let n = 0; for (const q of this.h) { if (q === v) n++; else { run.push(v.toString(36) + (n > 1 ? n.toString(36) : '')); v = q; n = 1; } } run.push(v.toString(36) + (n > 1 ? n.toString(36) : '')); const { d, money, earned, lv, found, hand, eaten, pulls, tears, best, streak, time, charge, over, ended, seen } = this; return { v: 1, d, h: run.join(','), money, earned, lv, found, hand, eaten, pulls, tears, best, streak, time, charge, over, ended, seen, wet: this.wet, goats: this.goats.map((g) => +g.x.toFixed(2)) }; }
  static fromJSON(o) {
    if (!o || typeof o !== 'object' || typeof o.h !== 'string') throw new Error('not a save'); const g = new Game(); g.d = Math.floor(num(o.d, 0, 0, DECADES.length - 1)); g.over = o.over === true && g.d === DECADES.length - 1; g.ended = g.over && o.ended === true; const L = g.dec.layers; g.h.fill(L); let i = 0; for (const s of o.h.split(',')) { const v = parseInt(s[0], 36); const n = s.length > 1 ? parseInt(s.slice(1), 36) : 1; if (!Number.isFinite(v) || !Number.isFinite(n)) throw new Error('not a save'); for (let k = 0; k < n && i < g.h.length; k++) g.h[i++] = Math.min(v, L); } if (g.over) g.h.fill(0); g.sum = g.h.reduce((a, v) => a + v, 0);
    for (const k of ['money', 'earned', 'hand', 'eaten', 'pulls', 'tears', 'best', 'streak', 'time', 'charge']) g[k] = num(o[k]); for (const t of TOOLS) g.lv[t.id] = Math.floor(num(o.lv?.[t.id], 0, 0, t.v.length - 1)); g.found = [...new Set(Array.isArray(o.found) ? o.found : [])].filter((id) => KEEPERS.some((k) => k.id === id)); g.seen = o.seen && typeof o.seen === 'object' ? { ...o.seen } : {}; for (let n = 0; n < g.val('goats'); n++) g.goats.push({ x: num(o.goats?.[n], 5 + n * 9, 0, W - 0.1), t: 0, go: null, dir: 1 }); const w = o.wet; if (w && [w.x, w.y, w.r, w.pulls].every(Number.isFinite)) g.wet = { x: w.x, y: w.y, r: w.r, pulls: Math.min(SOAK_PULLS, w.pulls) }; return g;
  }
}
// Height of one spot after a pull that goes down to `base` and can carry `arm` layers.
export const after = (v, base, arm) => Math.max(Math.min(v, base), v - arm);
