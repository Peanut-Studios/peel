// A player for the tests. It only uses what the page offers: point, pull, buy, bucket, coat.
import { W, H, PH, ROWS, COLS, SUB, GW, RELEASE, LAG } from './data.js';
import { TOOLS } from './data.js';
import { rng } from './rng.js';

export class Bot {
  // hand: units a second the hand moves (one unit is a sheet's width); aim: seconds between two pulls; smart: starts low, beside something thick
  constructor(game, { hand = 11, aim = 0.55, smart = true, read = 5, rash = 0.03, seed = 5 } = {}) { this.g = game; Object.assign(this, { hand, aim, smart, readFor: read, rash }); this.r = rng(seed); this.x = W * 0.1; this.y = 3; this.log = []; this.lost = 0; }
  note(what) { this.log.push({ t: this.g.time, what, left: this.g.left }); }
  wait(sec) { for (let t = 0; t < sec; t += 0.05) this.g.tick(0.05); }
  events() { for (const e of this.g.drain()) { if (e.type === 'keep') { this.note(`keep ${e.id}`); if (e.thread) this.note(`thread ${e.thread}`); this.wait(this.readFor); } if (e.type === 'decade') this.note(`decade ${e.d}`); } }
  shop() { const g = this.g; const open = TOOLS.filter((t) => g.open(t.id) && g.cost(t.id)).sort((a, b) => g.cost(a.id) - g.cost(b.id)); for (const t of open) if (g.buy(t.id)) { this.note(`buy ${t.id} ${g.lv[t.id]}`); this.wait(1.2); return true; } return false; }
  h(c, r) { return this.g.h[Math.floor((r + 0.5) * PH * SUB) * GW + Math.floor((c + 0.5) * SUB)]; }
  // One pull: look for the best place near the hand, go there, pull.
  step() {
    const g = this.g; if (g.over) return false; this.events(); while (this.shop()); this.events();
    if (g.ready) { g.startBig(); while (g.drawBig(1, 0.05) !== 'down') g.time += 0.05; this.events(); this.wait(2.5); return !g.over; }
    const arm = g.val('arm'); if (g.lv.bucket && g.charge >= g.soakNeed && !g.wet && arm > 1) { g.soak(this.x, this.y); this.wait(0.6); }
    let best = null; const cx = Math.floor(this.x);
    for (let c = Math.max(0, cx - 9); c < Math.min(COLS, cx + 10); c++) for (let r = 0; r < ROWS; r++) for (const n of this.smart ? [1, -1] : [1]) { const p = g.plan(c + 0.5, (r + 0.5) * PH, n, 0); if (!p || p.sheets < 0.3) continue; const far = Math.hypot(c - this.x, r * PH - this.y); const pit = this.smart && p.sheets < p.arm * 2 ? (g.dec.layers - this.h(c, r)) * 0.15 : 0; const s = (this.smart ? p.sheets + pit : 1 + this.r() * 3) / (this.aim + far * 0.03 + (p.x1 - p.x0) / Math.min(this.hand, g.val('water'))) + this.r() * 0.01; if (!best || s > best.s) best = { s, c, r, n }; }
    if (!best) { let c = -1; for (let k = 0; k < COLS && c < 0; k++) for (const q of [cx + k, cx - k]) if (q >= 0 && q < COLS && c < 0) for (let r = 0; r < ROWS; r++) if (this.h(q, r) > 0) c = q; this.lost++; this.wait(1); if (c < 0 || this.lost > 400) { const i = g.h.findIndex((v) => v > 0); if (i < 0) return !g.over; this.x = (i % GW) / SUB; this.y = Math.floor(i / GW) / SUB; g.grab(this.x, this.y, 1, 0); if (g.pull) while (g.pull) { g.draw(g.pull.want + 0.3, 0.05); g.time += 0.05; } return true; } this.x = c + 0.5; return true; }
    const x = best.c + 0.5; const y = (best.r + 0.5) * PH; this.wait(this.aim + Math.hypot(x - this.x, y - this.y) * 0.03); if (!g.grab(x, y, best.n, 0)) return true; const v = this.r() < this.rash ? 40 : Math.min(this.hand, g.val('water') * 1.02); let drag = 0; let res = ''; let n = 0; while (!res && n++ < 400) { drag += v * 0.02; res = g.draw(drag, 0.02); g.tick(0.02); } this.x = Math.max(0.5, Math.min(W - 0.5, x + best.n * drag)); this.y = Math.min(H - 0.1, y); this.events(); return true;
  }
}
